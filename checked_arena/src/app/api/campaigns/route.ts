import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { campaigns, notifications, guests } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET() {
  try {
    const all = await db.select().from(campaigns);
    return NextResponse.json(all);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, subject, message, channel = 'both', targetGroup = 'all', scheduledAt, sentCount = 0 } = body;

    if (!name || !message) {
      return NextResponse.json({ error: 'Name and message are required' }, { status: 400 });
    }

    const status = scheduledAt ? 'scheduled' : 'draft';

    const [created] = await db
      .insert(campaigns)
      .values({
        name,
        subject: subject || null,
        message,
        channel,
        targetGroup,
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        status,
        sentCount: Number(sentCount),
      })
      .returning();

    // If targetGroup is a specific segment, we'd filter guests; for now, log that this would queue
    const filter = targetGroup === 'all' ? null : targetGroup === 'pending' ? { rsvpStatus: 'pending' } : { group: targetGroup };

    let targets = await db.select().from(guests);
    if (filter) {
      if ('rsvpStatus' in filter) targets = targets.filter((g) => g.rsvpStatus === filter.rsvpStatus);
      else if ('group' in filter) targets = targets.filter((g) => (g.group || '').toLowerCase() === filter.group?.toLowerCase());
    }

    const queued: { channel: string; recipient: string; status: string }[] = [];

    for (const guest of targets) {
      if ((channel === 'email' || channel === 'both') && guest.email) {
        const [n] = await db
          .insert(notifications)
          .values({
            campaignId: created.id,
            guestId: guest.id,
            channel: 'email',
            recipient: guest.email,
            status: 'sent',
            sentAt: new Date(),
          })
          .returning();
        queued.push({ channel: 'email', recipient: guest.email, status: n.status || 'sent' });
      }
      if ((channel === 'sms' || channel === 'both') && guest.phone) {
        const [n] = await db
          .insert(notifications)
          .values({
            campaignId: created.id,
            guestId: guest.id,
            channel: 'sms',
            recipient: guest.phone,
            status: 'sent',
            sentAt: new Date(),
          })
          .returning();
        queued.push({ channel: 'sms', recipient: guest.phone, status: n.status || 'sent' });
      }
    }

    // Update sentCount
    if (queued.length > 0) {
      await db
        .update(campaigns)
        .set({ sentCount: queued.length, status: 'sent', sentAt: new Date() })
        .where(eq(campaigns.id, created.id));
    }

    return NextResponse.json({
      ...created,
      queuedCount: queued.length,
      queued,
    });
  } catch (error) {
    console.error('Create campaign error:', error);
    return NextResponse.json({ error: 'Failed to create campaign' }, { status: 500 });
  }
}
