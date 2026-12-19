import 'dotenv/config';
import { db } from '@/db';
import { guests, events, campaigns, notifications } from '@/db/schema';

async function seed() {
  console.log('🌱 Seeding database...');

  try {
    // Clear existing data
    await db.delete(notifications);
    await db.delete(campaigns);
    await db.delete(guests);
    await db.delete(events);

    console.log('✓ Cleared existing data');

    // Seed guests
    const guestData = [
      { name: 'Rohan Malhotra', email: 'rohan@example.com', phone: '+919876500001', group: 'Family', rsvpStatus: 'accepted', guestsCount: 3, dietaryNotes: 'Vegetarian' },
      { name: 'Meera Iyer', email: 'meera@example.com', phone: '+919876500002', group: 'Family', rsvpStatus: 'accepted', guestsCount: 2, dietaryNotes: null },
      { name: 'Vikram Singh', email: 'vikram@example.com', phone: '+919876500003', group: 'Colleagues', rsvpStatus: 'pending', guestsCount: 1, dietaryNotes: null },
      { name: 'Ananya Rao', email: 'ananya@example.com', phone: '+919876500004', group: 'Friends', rsvpStatus: 'accepted', guestsCount: 2, dietaryNotes: 'Vegan' },
      { name: 'Arjun Reddy', email: 'arjun@example.com', phone: '+919876500005', group: 'College', rsvpStatus: 'declined', guestsCount: 1, dietaryNotes: null },
      { name: 'Isha Kapoor', email: 'isha@example.com', phone: '+919876500006', group: 'Friends', rsvpStatus: 'pending', guestsCount: 2, dietaryNotes: 'No onions' },
      { name: 'Karan Mehta', email: 'karan@example.com', phone: '+919876500007', group: 'Colleagues', rsvpStatus: 'accepted', guestsCount: 1, dietaryNotes: null },
      { name: 'Neha Gupta', email: 'neha@example.com', phone: '+919876500008', group: 'Friends', rsvpStatus: 'accepted', guestsCount: 2, dietaryNotes: null },
      { name: 'Aditya Sharma', email: 'aditya@example.com', phone: '+919876500009', group: 'Family', rsvpStatus: 'accepted', guestsCount: 4, dietaryNotes: null },
      { name: 'Saanvi Patel', email: 'saanvi@example.com', phone: '+919876500010', group: 'College', rsvpStatus: 'accepted', guestsCount: 1, dietaryNotes: 'Gluten-free' },
      { name: 'Dev Joshi', email: 'dev@example.com', phone: '+919876500011', group: 'Colleagues', rsvpStatus: 'pending', guestsCount: 2, dietaryNotes: null },
      { name: 'Riya Nair', email: 'riya@example.com', phone: '+919876500012', group: 'Friends', rsvpStatus: 'accepted', guestsCount: 2, dietaryNotes: null },
    ];

    await db.insert(guests).values(guestData);
    console.log(`✓ Inserted ${guestData.length} guests`);

    // Seed events
    const eventData = [
      {
        title: 'Sangeet Night',
        description: 'An evening of music, dance, and family performances. Dress code: festive ethnic.',
        date: new Date('2024-06-13T19:00:00Z'),
        location: 'The Terrace at Oberoi',
        address: '42 MG Road, Bangalore',
        eventType: 'rehearsal',
      },
      {
        title: 'Mehendi Ceremony',
        description: 'Intimate henna afternoon with close family. Traditional Rajasthani motifs.',
        date: new Date('2024-06-14T14:00:00Z'),
        location: "Priya's Family Residence",
        address: 'Koramangala, Bangalore',
        eventType: 'ceremony',
      },
      {
        title: 'The Wedding Ceremony',
        description: 'A traditional Hindu ceremony under a mandap draped in ten thousand jasmine flowers.',
        date: new Date('2024-06-15T16:00:00Z'),
        location: 'Palace Grounds',
        address: 'Palace Road, Bangalore',
        eventType: 'ceremony',
      },
      {
        title: 'Reception & Dinner',
        description: 'Candlelit dinner, first dance, and an evening of celebration under the stars.',
        date: new Date('2024-06-15T19:30:00Z'),
        location: 'The Leela Palace Ballroom',
        address: 'Airport Road, Bangalore',
        eventType: 'reception',
      },
      {
        title: 'Farewell Brunch',
        description: 'A relaxed brunch for out-of-town guests. Goodbye for now — see you on the other side of forever.',
        date: new Date('2024-06-16T10:30:00Z'),
        location: 'Botanical House',
        address: 'Lalbagh, Bangalore',
        eventType: 'reception',
      },
    ];

    await db.insert(events).values(eventData);
    console.log(`✓ Inserted ${eventData.length} events`);

    // Seed campaigns
    const campaignData = [
      {
        name: 'Save the Date — Official',
        subject: "You're invited · June 15, 2024",
        message: "We're getting married! Save the date.",
        channel: 'both',
        targetGroup: 'all',
        status: 'sent',
        sentCount: 128,
        sentAt: new Date('2024-05-15T10:00:00Z'),
      },
      {
        name: 'Week-1 Reminder',
        subject: 'One week to go!',
        message: "Can't wait to see you this Saturday.",
        channel: 'email',
        targetGroup: 'all',
        status: 'sent',
        sentCount: 112,
        sentAt: new Date('2024-06-08T10:00:00Z'),
      },
      {
        name: 'Sangeet Night — SMS',
        subject: null,
        message: "Sangeet night at 7 PM tomorrow! Don't miss it.",
        channel: 'sms',
        targetGroup: 'family',
        status: 'sent',
        sentCount: 48,
        sentAt: new Date('2024-06-12T18:00:00Z'),
      },
      {
        name: 'RSVP Follow-up',
        subject: "Have you RSVP'd yet?",
        message: "We'd love to hear from you.",
        channel: 'email',
        targetGroup: 'pending',
        status: 'scheduled',
        scheduledAt: new Date('2024-06-10T10:00:00Z'),
        sentCount: 0,
      },
      {
        name: 'Final Week Itinerary',
        subject: 'Your complete wedding itinerary',
        message: "Here's what to expect this week.",
        channel: 'both',
        targetGroup: 'all',
        status: 'draft',
        sentCount: 0,
      },
      {
        name: 'Thank You — Post-Wedding',
        subject: 'Thank you for celebrating with us',
        message: 'We had the best day of our lives.',
        channel: 'email',
        targetGroup: 'all',
        status: 'draft',
        sentCount: 0,
      },
    ];

    await db.insert(campaigns).values(campaignData);
    console.log(`✓ Inserted ${campaignData.length} campaigns`);

    // Seed some notifications
    const notificationData = [
      { campaignId: 1, guestId: 1, channel: 'email', recipient: 'rohan@example.com', status: 'sent', sentAt: new Date('2024-05-15T10:00:00Z') },
      { campaignId: 1, guestId: 1, channel: 'sms', recipient: '+919876500001', status: 'sent', sentAt: new Date('2024-05-15T10:00:00Z') },
      { campaignId: 2, guestId: 2, channel: 'email', recipient: 'meera@example.com', status: 'sent', sentAt: new Date('2024-06-08T10:00:00Z') },
      { campaignId: 3, guestId: 3, channel: 'sms', recipient: '+919876500003', status: 'sent', sentAt: new Date('2024-06-12T18:00:00Z') },
    ];

    await db.insert(notifications).values(notificationData);
    console.log(`✓ Inserted ${notificationData.length} notifications`);

    console.log('✅ Seed complete!');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }

  process.exit(0);
}

seed();
