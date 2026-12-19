import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { guests } from '@/db/schema';

export async function GET() {
  try {
    const all = await db.select().from(guests);
    return NextResponse.json(all);
  } catch {
    return NextResponse.json([]);
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, group = 'General', rsvpStatus = 'pending', guestsCount = 1, dietaryNotes } = body;

    if (!name) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 });
    }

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

    return NextResponse.json(created);
  } catch (error) {
    console.error('Create guest error:', error);
    return NextResponse.json({ error: 'Failed to create guest' }, { status: 500 });
  }
}
