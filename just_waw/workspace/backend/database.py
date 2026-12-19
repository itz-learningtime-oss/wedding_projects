import json
import os
import sqlite3
from contextlib import contextmanager
from pathlib import Path

DB_PATH = Path(__file__).parent / "lumina.db"
UPLOAD_DIR = Path(__file__).parent / "uploads"
UPLOAD_DIR.mkdir(exist_ok=True)


def get_connection():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    conn.execute("PRAGMA journal_mode = WAL")
    return conn


@contextmanager
def db():
    conn = get_connection()
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def row_to_dict(row):
    if row is None:
        return None
    data = dict(row)
    for key, value in list(data.items()):
        if isinstance(value, str) and (value.startswith("{") or value.startswith("[")):
            try:
                data[key] = json.loads(value)
            except (json.JSONDecodeError, TypeError):
                pass
    return data


def init_schema():
    with db() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL,
                name TEXT NOT NULL,
                role TEXT NOT NULL DEFAULT 'admin'
            );

            CREATE TABLE IF NOT EXISTS weddings (
                id INTEGER PRIMARY KEY,
                slug TEXT UNIQUE NOT NULL,
                couple_one TEXT NOT NULL,
                couple_two TEXT NOT NULL,
                date TEXT NOT NULL,
                time TEXT,
                venue TEXT,
                venue_address TEXT,
                city TEXT,
                story TEXT,
                hero_image TEXT,
                theme TEXT,
                hashtag TEXT,
                password_protect INTEGER DEFAULT 0,
                features TEXT,
                branding TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS events (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                name TEXT NOT NULL,
                date TEXT,
                start_time TEXT,
                end_time TEXT,
                venue TEXT,
                address TEXT,
                description TEXT,
                dress_code TEXT,
                sort_order INTEGER DEFAULT 0,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS parties (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                party_name TEXT NOT NULL,
                email TEXT,
                phone TEXT,
                tier TEXT DEFAULT 'A',
                status TEXT DEFAULT 'pending',
                has_responded INTEGER DEFAULT 0,
                message TEXT,
                admin_notes TEXT,
                invite_code TEXT UNIQUE,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS guests (
                id INTEGER PRIMARY KEY,
                party_id INTEGER NOT NULL,
                wedding_id INTEGER NOT NULL,
                name TEXT NOT NULL,
                is_plus_one INTEGER DEFAULT 0,
                is_attending INTEGER,
                meal TEXT,
                dietary TEXT,
                events TEXT,
                FOREIGN KEY (party_id) REFERENCES parties(id) ON DELETE CASCADE,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS photos (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                album_id INTEGER,
                filename TEXT,
                url TEXT NOT NULL,
                moment TEXT,
                caption TEXT,
                caption_style TEXT DEFAULT 'cinematic',
                quality_score REAL DEFAULT 0,
                aesthetic_score REAL DEFAULT 0,
                blur_score REAL DEFAULT 0,
                exposure_score REAL DEFAULT 0,
                final_rank REAL DEFAULT 0,
                faces TEXT,
                cluster_ids TEXT,
                curated INTEGER DEFAULT 1,
                guest_upload INTEGER DEFAULT 0,
                moderation TEXT DEFAULT 'approved',
                reaction_count INTEGER DEFAULT 0,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS albums (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                title TEXT NOT NULL,
                type TEXT DEFAULT 'wedding',
                status TEXT DEFAULT 'ready',
                cover_url TEXT,
                caption_style TEXT DEFAULT 'cinematic',
                print_format TEXT DEFAULT 'linen',
                page_count INTEGER DEFAULT 0,
                share_token TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS face_clusters (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                label TEXT,
                photo_count INTEGER DEFAULT 0,
                thumbnail TEXT,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS registry_items (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                name TEXT NOT NULL,
                description TEXT,
                price REAL NOT NULL,
                funded REAL DEFAULT 0,
                image TEXT,
                category TEXT,
                url TEXT,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS gifts (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                item_id INTEGER,
                guest_name TEXT,
                amount REAL,
                message TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS campaigns (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                campaign_key TEXT NOT NULL,
                name TEXT NOT NULL,
                subject TEXT,
                body TEXT,
                sms_body TEXT,
                channels TEXT,
                status TEXT DEFAULT 'draft',
                sent_count INTEGER DEFAULT 0,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS notifications (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                party_id INTEGER,
                campaign_id INTEGER,
                channel TEXT NOT NULL,
                recipient TEXT,
                subject TEXT,
                body TEXT,
                status TEXT DEFAULT 'sent',
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS reactions (
                id INTEGER PRIMARY KEY,
                photo_id INTEGER NOT NULL,
                emoji TEXT NOT NULL,
                guest_name TEXT,
                FOREIGN KEY (photo_id) REFERENCES photos(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS hotels (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                name TEXT NOT NULL,
                area TEXT,
                price_from TEXT,
                url TEXT,
                note TEXT,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS print_orders (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                album_id INTEGER,
                format TEXT,
                paper TEXT,
                quantity INTEGER DEFAULT 1,
                status TEXT DEFAULT 'pending',
                total REAL,
                shipping_name TEXT,
                shipping_address TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );

            CREATE TABLE IF NOT EXISTS story_milestones (
                id INTEGER PRIMARY KEY,
                wedding_id INTEGER NOT NULL,
                year TEXT,
                title TEXT,
                body TEXT,
                image TEXT,
                sort_order INTEGER DEFAULT 0,
                FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
            );
            """
        )
