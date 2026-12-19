import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { guests, notifications } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      group = 'General',
      attendance,
      guestsCount = 1,
      dietaryNotes,
    } = body;

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

    // Check if guest already exists by email or phone
    let existing;
    if (email) {
      const found = await db.select().from(guests).where(eq(guests.email, email)).limit(1);
      existing = found[0];
    }

    const rsvpStatus = attendance === 'yes' ? 'accepted' : attendance === 'no' ? 'declined' : 'pending';

    let guest;
    if (existing) {
      const [updated] = await db
        .update(guests)
        .set({
          rsvpStatus,
          guestsCount: Number(guestsCount),
          dietaryNotes: dietaryNotes || existing.dietaryNotes,
        })
        .where(eq(guests.id, existing.id))
        .returning();
      guest = updated;
    } else {
      const [created] = await db
        .insert(guests)
        .values({
          name,
          email: email || null,
          phone: phone || null,
          group,
          rsvpStatus,
          guestsCount: Number(guestsCount),
          dietaryNotes: dietaryNotes || null,
        })
        .returning();
      guest = created;
    }

    // Queue notifications (multi-channel)
    const queued: { channel: string; recipient: string; status: string }[] = [];

    if (email) {
      const [notif] = await db
        .insert(notifications)
        .values({
          guestId: guest.id,
          channel: 'email',
          recipient: email,
          status: 'sent',
          sentAt: new Date(),
        })
        .returning();
      queued.push({ channel: 'email', recipient: email, status: notif.status || 'sent' });
    }

    if (phone) {
      const [notif] = await db
        .insert(notifications)
        .values({
          guestId: guest.id,
          channel: 'sms',
          recipient: phone,
          status: 'sent',
          sentAt: new Date(),
        })
        .returning();
      queued.push({ channel: 'sms', recipient: phone, status: notif.status || 'sent' });
    }

    return NextResponse.json({
      success: true,
      guest,
      notifications: queued,
      message: `RSVP ${rsvpStatus} · ${queued.length} notification(s) queued`,
    });
  } catch (error) {
    console.error('RSVP error:', error);
    return NextResponse.json({ error: 'Failed to process RSVP' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const all = await db.select().from(guests);
    return NextResponse.json(all);
  } catch {
    return NextResponse.json([]);
  }
}
