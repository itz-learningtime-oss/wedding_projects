import json
import secrets

from database import db, init_schema


def seed():
    init_schema()
    with db() as conn:
        existing = conn.execute("SELECT id FROM weddings WHERE slug = ?", ("elena-and-james",)).fetchone()
        if existing:
            return

        conn.execute(
            "INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)",
            ("admin@lumina.studio", "lumina", "Studio Admin", "admin"),
        )

        features = json.dumps(
            {
                "hotels": True,
                "registry": True,
                "photos": True,
                "rsvp": True,
                "story": True,
                "schedule": True,
            }
        )
        branding = json.dumps(
            {
                "primary": "#c9a227",
                "accent": "#5c1a2e",
                "font": "Cormorant Garamond",
            }
        )
        conn.execute(
            """
            INSERT INTO weddings (
                slug, couple_one, couple_two, date, time, venue, venue_address, city,
                story, hero_image, theme, hashtag, features, branding
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                "elena-and-james",
                "Elena Rossi",
                "James Calder",
                "2026-10-17",
                "16:00",
                "Villa Lumina",
                "Via dei Giardini 48, Tuscany",
                "Florence",
                "They met over espresso in a rain-soaked Florence courtyard, argued about Fellini, and never quite stopped talking. Six years later, the courtyard becomes a chapel.",
                "https://images.unsplash.com/photo-1519741497674-611481863552?w=1800&q=80",
                "warm-gold",
                "#ElenaAndJames",
                features,
                branding,
            ),
        )
        wedding_id = conn.execute("SELECT last_insert_rowid()").fetchone()[0]

        events = [
            ("Welcome Aperitivo", "2026-10-16", "18:30", "21:00", "Osteria del Borgo", "Piazza della Signoria", "A toast under the loggia. Linen, citrus, and a string quartet.", "Smart casual"),
            ("Ceremony", "2026-10-17", "16:00", "17:00", "Villa Lumina Chapel", "Via dei Giardini 48", "Vows in the lemon garden as the light turns gold.", "Black tie optional"),
            ("Cocktail Hour", "2026-10-17", "17:00", "18:30", "Villa Terraces", "Via dei Giardini 48", "Spritz, olives, and the first dance rehearsal no one asked for.", "Black tie optional"),
            ("Dinner & Dancing", "2026-10-17", "18:30", "00:00", "Villa Lumina Ballroom", "Via dei Giardini 48", "A long table, a longer night.", "Black tie optional"),
            ("Farewell Brunch", "2026-10-18", "11:00", "14:00", "Villa Courtyard", "Via dei Giardini 48", "Coffee, pastry, and one last slow morning.", "Daytime chic"),
        ]
        for i, e in enumerate(events):
            conn.execute(
                """
                INSERT INTO events (wedding_id, name, date, start_time, end_time, venue, address, description, dress_code, sort_order)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (wedding_id, *e, i),
            )

        milestones = [
            ("2018", "A courtyard in the rain", "Elena ducked into Caffe Cibreo. James was already arguing with the barista about the grind. She joined the argument."),
            ("2020", "The long winter", "They cooked every recipe in Marcella Hazan twice. The second pass was better."),
            ("2023", "A key, a terrace", "They signed a lease above an old bookbinder. The terrace faces west. Sunset became a ritual."),
            ("2025", "The question", "He asked in the same courtyard, same rain, worse espresso. She said yes before he finished."),
            ("2026", "Villa Lumina", "Friends, family, and a lemon garden. The story continues in gold light."),
        ]
        for i, m in enumerate(milestones):
            conn.execute(
                "INSERT INTO story_milestones (wedding_id, year, title, body, sort_order) VALUES (?, ?, ?, ?, ?)",
                (wedding_id, *m, i),
            )

        parties = [
            ("The Rossi Family", "chiara.rossi@example.com", "+39 333 120 4481", "A", "replied", 1, "Can't wait to dance.", "ROSSI-A1"),
            ("The Calder Family", "margaret.calder@example.com", "+1 415 882 1104", "A", "replied", 1, "We will be there early.", "CALDER-A1"),
            ("Sofia & Luca Bianchi", "sofia.bianchi@example.com", "+39 347 901 2208", "A", "invited", 0, "", "BIANCHI-A2"),
            ("Priya Mehta", "priya.mehta@example.com", "+1 917 440 2281", "A", "replied", 1, "Flying in Thursday.", "MEHTA-A3"),
            ("The Chen Party", "wei.chen@example.com", "+1 650 771 0092", "B", "invited", 0, "", "CHEN-B1"),
            ("Amelia Hart", "amelia.hart@example.com", "+44 7700 900182", "A", "replied", 1, "Plus one confirmed.", "HART-A4"),
            ("Noah & Elise Park", "noah.park@example.com", "+1 206 555 0199", "B", "pending", 0, "", "PARK-B2"),
            ("The Moretti Cousins", "giulia.moretti@example.com", "+39 320 441 7782", "B", "invited", 0, "", "MORETTI-B3"),
            ("Daniel Okonkwo", "daniel.okonkwo@example.com", "+44 7911 123456", "A", "replied", 1, "Allergic to shellfish.", "OKONKWO-A5"),
            ("Studio Friends", "hello@atelierluna.com", "+1 212 555 0144", "C", "pending", 0, "", "STUDIO-C1"),
        ]
        party_ids = []
        for p in parties:
            conn.execute(
                """
                INSERT INTO parties (wedding_id, party_name, email, phone, tier, status, has_responded, message, invite_code)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (wedding_id, *p),
            )
            party_ids.append(conn.execute("SELECT last_insert_rowid()").fetchone()[0])

        guest_rows = [
            (party_ids[0], "Chiara Rossi", 0, 1, "Fish", "None", ["Ceremony", "Dinner & Dancing"]),
            (party_ids[0], "Marco Rossi", 0, 1, "Meat", "None", ["Ceremony", "Dinner & Dancing"]),
            (party_ids[0], "Nonna Rosa", 0, 1, "Vegetarian", "Gluten-free", ["Ceremony", "Dinner & Dancing"]),
            (party_ids[1], "Margaret Calder", 0, 1, "Fish", "None", ["Welcome Aperitivo", "Ceremony", "Dinner & Dancing", "Farewell Brunch"]),
            (party_ids[1], "Robert Calder", 0, 1, "Meat", "None", ["Welcome Aperitivo", "Ceremony", "Dinner & Dancing", "Farewell Brunch"]),
            (party_ids[2], "Sofia Bianchi", 0, None, None, None, ["Ceremony", "Dinner & Dancing"]),
            (party_ids[2], "Luca Bianchi", 0, None, None, None, ["Ceremony", "Dinner & Dancing"]),
            (party_ids[3], "Priya Mehta", 0, 1, "Vegetarian", "None", ["Ceremony", "Cocktail Hour", "Dinner & Dancing"]),
            (party_ids[4], "Wei Chen", 0, None, None, None, ["Ceremony", "Dinner & Dancing"]),
            (party_ids[4], "Mei Chen", 0, None, None, None, ["Ceremony", "Dinner & Dancing"]),
            (party_ids[5], "Amelia Hart", 0, 1, "Fish", "None", ["Ceremony", "Dinner & Dancing"]),
            (party_ids[5], "Guest of Amelia", 1, 1, "Meat", "None", ["Ceremony", "Dinner & Dancing"]),
            (party_ids[6], "Noah Park", 0, None, None, None, ["Ceremony"]),
            (party_ids[6], "Elise Park", 0, None, None, None, ["Ceremony"]),
            (party_ids[7], "Giulia Moretti", 0, None, None, None, ["Welcome Aperitivo", "Ceremony", "Dinner & Dancing"]),
            (party_ids[7], "Paolo Moretti", 0, None, None, None, ["Welcome Aperitivo", "Ceremony", "Dinner & Dancing"]),
            (party_ids[8], "Daniel Okonkwo", 0, 1, "Meat", "Shellfish allergy", ["Ceremony", "Dinner & Dancing", "Farewell Brunch"]),
            (party_ids[9], "Lina Ortega", 0, None, None, None, ["Ceremony"]),
        ]
        for g in guest_rows:
            conn.execute(
                """
                INSERT INTO guests (party_id, wedding_id, name, is_plus_one, is_attending, meal, dietary, events)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (g[0], wedding_id, g[1], g[2], g[3], g[4], g[5], json.dumps(g[6])),
            )

        conn.execute(
            """
            INSERT INTO albums (wedding_id, title, type, status, cover_url, caption_style, print_format, page_count, share_token)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                wedding_id,
                "Elena & James — Villa Lumina",
                "wedding",
                "ready",
                "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
                "cinematic",
                "linen-hardcover",
                24,
                secrets.token_hex(8),
            ),
        )
        album_id = conn.execute("SELECT last_insert_rowid()").fetchone()[0]

        photos = [
            ("https://images.unsplash.com/photo-1519741497674-611481863552?w=1400&q=80", "Ceremony", "Gold hour at the chapel doors — the garden holds its breath.", 0.94, 0.91, 0.12, 0.88, 0.93, "Couple", 0),
            ("https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1400&q=80", "Ceremony", "Vows spoken into lemon-scented air.", 0.92, 0.89, 0.18, 0.86, 0.90, "Couple", 0),
            ("https://images.unsplash.com/photo-1511285560929-80b456fe9cff?w=1400&q=80", "Portraits", "A quiet frame between two families becoming one.", 0.88, 0.93, 0.10, 0.90, 0.91, "Elena", 0),
            ("https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=1400&q=80", "Portraits", "James, still, as if the light chose him.", 0.86, 0.87, 0.22, 0.84, 0.86, "James", 0),
            ("https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=1400&q=80", "Details", "Silk, stone, and a single sprig of olive.", 0.90, 0.84, 0.15, 0.92, 0.88, "", 0),
            ("https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=1400&q=80", "Tablescape", "Long tables set for a night that will not hurry.", 0.83, 0.88, 0.20, 0.81, 0.84, "", 0),
            ("https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1400&q=80", "Dinner", "Candlelight turning conversation into film stills.", 0.87, 0.90, 0.14, 0.85, 0.88, "Guests", 0),
            ("https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1400&q=80", "Dancing", "The floor opens. The night follows.", 0.81, 0.86, 0.28, 0.79, 0.82, "Guests", 0),
            ("https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1400&q=80", "Portraits", "Hands, rings, and the hush after yes.", 0.95, 0.92, 0.08, 0.91, 0.94, "Couple", 0),
            ("https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1400&q=80", "Getting Ready", "Veil, window light, a last look in the mirror.", 0.89, 0.85, 0.16, 0.87, 0.87, "Elena", 0),
            ("https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1400&q=80", "Details", "The bouquet, still wild, still precise.", 0.91, 0.88, 0.11, 0.90, 0.90, "", 0),
            ("https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1400&q=80", "First Look", "They found each other before the guests did.", 0.93, 0.94, 0.09, 0.89, 0.93, "Couple", 0),
            ("https://images.unsplash.com/photo-1529636798458-92182e662535?w=1400&q=80", "Guests", "Chiara laughing as the quartet finds the waltz.", 0.78, 0.80, 0.31, 0.76, 0.78, "Chiara", 1),
            ("https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=1400&q=80", "Ceremony", "Petals on stone. The aisle remembers every step.", 0.85, 0.82, 0.19, 0.83, 0.84, "", 0),
            ("https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=1400&q=80", "Portraits", "Tuscany behind them, the rest of the story ahead.", 0.90, 0.91, 0.13, 0.88, 0.90, "Couple", 0),
            ("https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1400&q=80&sat=-20", "Dinner", "A toast that lasts longer than the speech.", 0.72, 0.70, 0.42, 0.68, 0.69, "Guests", 1),
        ]
        clusters = {"Couple": 1, "Elena": 2, "James": 3, "Guests": 4, "Chiara": 5}
        for url, moment, caption, q, a, b, e, f, face, guest in photos:
            cluster = [clusters[face]] if face in clusters else []
            conn.execute(
                """
                INSERT INTO photos (
                    wedding_id, album_id, url, moment, caption, caption_style,
                    quality_score, aesthetic_score, blur_score, exposure_score, final_rank,
                    faces, cluster_ids, curated, guest_upload, moderation
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    wedding_id,
                    album_id,
                    url,
                    moment,
                    caption,
                    "cinematic",
                    q,
                    a,
                    b,
                    e,
                    f,
                    json.dumps([face] if face else []),
                    json.dumps(cluster),
                    1 if f >= 0.75 else 0,
                    guest,
                    "approved" if not guest else "pending",
                ),
            )

        for label, count, thumb in [
            ("Elena", 4, photos[2][0]),
            ("James", 3, photos[3][0]),
            ("Couple", 6, photos[0][0]),
            ("Guests", 3, photos[6][0]),
            ("Chiara", 1, photos[12][0]),
        ]:
            conn.execute(
                "INSERT INTO face_clusters (wedding_id, label, photo_count, thumbnail) VALUES (?, ?, ?, ?)",
                (wedding_id, label, count, thumb),
            )

        registry = [
            ("Villa weekend for two", "A return to Tuscany, off-season, no schedule.", 2400, 800, "Travel", "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800"),
            ("Le Creuset braiser", "The pan that will see every Sunday.", 320, 320, "Home", "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800"),
            ("Olive trees for the terrace", "Two young trees. A lifetime of harvest.", 180, 90, "Garden", "https://images.unsplash.com/photo-1474979266404-7ea641234375?w=800"),
            ("Honeymoon fund — Amalfi", "Boats, cliffs, and too much limoncello.", 1800, 450, "Travel", "https://images.unsplash.com/photo-1533106497176-45ae19e68ba2?w=800"),
            ("Linen tablecloth, 4m", "For the dinners that last past midnight.", 220, 0, "Home", "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800"),
            ("Vinyl: the first-dance pressing", "A private pressing of the waltz they chose.", 140, 140, "Keepsake", "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800"),
        ]
        for r in registry:
            conn.execute(
                """
                INSERT INTO registry_items (wedding_id, name, description, price, funded, category, image)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (wedding_id, r[0], r[1], r[2], r[3], r[4], r[5]),
            )

        conn.execute(
            "INSERT INTO gifts (wedding_id, item_id, guest_name, amount, message) VALUES (?, ?, ?, ?, ?)",
            (wedding_id, 1, "The Calder Family", 400, "For the return trip."),
        )
        conn.execute(
            "INSERT INTO gifts (wedding_id, item_id, guest_name, amount, message) VALUES (?, ?, ?, ?, ?)",
            (wedding_id, 4, "Priya Mehta", 250, "Swim for me."),
        )

        campaigns = [
            ("save-the-date", "Save the Date", "Save the date — Elena & James, 17 Oct 2026",
             "We found a villa in the hills and a date that feels like gold hour. Please hold 16–18 October 2026.",
             "Elena & James: 17 Oct 2026, Villa Lumina, Florence. Save the date."),
            ("formal-invitation", "Formal Invitation", "You are invited to the wedding of Elena & James",
             "With great joy, Elena Rossi and James Calder invite you to celebrate their marriage at Villa Lumina.",
             "You are invited: Elena & James, 17 Oct, Villa Lumina. RSVP via your invite link."),
            ("rsvp-reminder", "RSVP Reminder", "A gentle RSVP reminder",
             "We would love to know if you can join us. Kindly RSVP at your earliest convenience.",
             "Reminder: please RSVP for Elena & James. Link in your invitation."),
            ("logistics-update", "Logistics", "Travel notes for Villa Lumina",
             "Shuttles from Florence Santa Maria Novella at 14:30. Parking is limited. Black tie optional.",
             "Logistics: shuttle 14:30 from SMN Florence. Limited parking. See the wedding site."),
            ("day-of-alert", "Day-of Alert", "Today we marry",
             "The lemon garden is ready. Ceremony at 16:00. We cannot wait to see you.",
             "Today: ceremony 16:00 Villa Lumina. See you in the garden."),
            ("thank-you", "Thank You", "Thank you, from Elena & James",
             "The night lives on in our album. Thank you for filling the villa with your voices.",
             "Thank you for celebrating with us. The album is live on the wedding site."),
        ]
        for c in campaigns:
            conn.execute(
                """
                INSERT INTO campaigns (wedding_id, campaign_key, name, subject, body, sms_body, channels, status, sent_count)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (wedding_id, c[0], c[1], c[2], c[3], c[4], json.dumps(["email", "sms"]), "ready", 4 if c[0] == "save-the-date" else 0),
            )

        hotels = [
            ("Hotel Lungarno", "Oltrarno", "from EUR 420", "https://example.com/lungarno", "River rooms, 25 min by car."),
            ("Villa San Michele", "Fiesole", "from EUR 680", "https://example.com/sanmichele", "A former monastery in the hills."),
            ("Portrait Firenze", "Ponte Vecchio", "from EUR 510", "https://example.com/portrait", "Intimate, central, Ferragamo."),
        ]
        for h in hotels:
            conn.execute(
                "INSERT INTO hotels (wedding_id, name, area, price_from, url, note) VALUES (?, ?, ?, ?, ?, ?)",
                (wedding_id, *h),
            )

        conn.execute(
            """
            INSERT INTO notifications (wedding_id, party_id, campaign_id, channel, recipient, subject, body, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (wedding_id, party_ids[0], 1, "email", "chiara.rossi@example.com", "Save the date — Elena & James, 17 Oct 2026", campaigns[0][3], "sent"),
        )
        conn.execute(
            """
            INSERT INTO notifications (wedding_id, party_id, campaign_id, channel, recipient, subject, body, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (wedding_id, party_ids[0], 1, "sms", "+39 333 120 4481", "", campaigns[0][4], "sent"),
        )


if __name__ == "__main__":
    seed()
    print("Seeded Lumina demo wedding.")
