import json
import os
import secrets
import uuid
from datetime import datetime
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel

from ai_pipeline import analyze_image, cluster_faces, generate_caption, sequence_album
from database import UPLOAD_DIR, db, init_schema, row_to_dict
from seed import seed

app = FastAPI(title="Lumina", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR.mkdir(exist_ok=True)
app.mount("/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

init_schema()
seed()


def rows(conn, sql, params=()):
    return [row_to_dict(r) for r in conn.execute(sql, params).fetchall()]


def one(conn, sql, params=()):
    return row_to_dict(conn.execute(sql, params).fetchone())


class LoginBody(BaseModel):
    email: str
    password: str


class WeddingUpdate(BaseModel):
    couple_one: Optional[str] = None
    couple_two: Optional[str] = None
    date: Optional[str] = None
    time: Optional[str] = None
    venue: Optional[str] = None
    venue_address: Optional[str] = None
    city: Optional[str] = None
    story: Optional[str] = None
    theme: Optional[str] = None
    hashtag: Optional[str] = None
    features: Optional[dict] = None
    branding: Optional[dict] = None


class EventBody(BaseModel):
    name: str
    date: Optional[str] = None
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    venue: Optional[str] = None
    address: Optional[str] = None
    description: Optional[str] = None
    dress_code: Optional[str] = None


class PartyBody(BaseModel):
    party_name: str
    email: Optional[str] = None
    phone: Optional[str] = None
    tier: str = "A"
    guests: list = []


class RsvpSearch(BaseModel):
    name: Optional[str] = None
    code: Optional[str] = None
    slug: str = "elena-and-james"


class RsvpSubmit(BaseModel):
    party_id: int
    email: Optional[str] = None
    phone: Optional[str] = None
    message: Optional[str] = None
    guests: list


class RegistryContribute(BaseModel):
    item_id: int
    guest_name: str
    amount: float
    message: Optional[str] = ""


class CampaignSend(BaseModel):
    campaign_id: int
    party_ids: Optional[list] = None
    channels: list = ["email"]


class CaptionBody(BaseModel):
    photo_id: int
    style: str = "cinematic"


class AlbumCreate(BaseModel):
    title: str
    type: str = "wedding"
    caption_style: str = "cinematic"
    print_format: str = "linen-hardcover"


class PrintOrderBody(BaseModel):
    album_id: int
    format: str = "linen-hardcover"
    paper: str = "cotton-rag"
    quantity: int = 1
    shipping_name: str
    shipping_address: str


class ReactionBody(BaseModel):
    emoji: str
    guest_name: Optional[str] = "Guest"


class PhotoModeration(BaseModel):
    moderation: str
    curated: Optional[int] = None


@app.get("/api/health")
def health():
    return {"ok": True, "service": "lumina"}


@app.post("/api/auth/login")
def login(body: LoginBody):
    with db() as conn:
        user = one(conn, "SELECT * FROM users WHERE email = ? AND password = ?", (body.email, body.password))
    if not user:
        raise HTTPException(401, "Invalid credentials")
    return {"token": "lumina-session", "user": {"id": user["id"], "email": user["email"], "name": user["name"], "role": user["role"]}}


@app.get("/api/weddings")
def list_weddings():
    with db() as conn:
        return rows(conn, "SELECT * FROM weddings ORDER BY date")


@app.get("/api/weddings/{slug}")
def get_wedding(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT * FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        wedding["events"] = rows(conn, "SELECT * FROM events WHERE wedding_id = ? ORDER BY sort_order", (wedding["id"],))
        wedding["milestones"] = rows(conn, "SELECT * FROM story_milestones WHERE wedding_id = ? ORDER BY sort_order", (wedding["id"],))
        wedding["hotels"] = rows(conn, "SELECT * FROM hotels WHERE wedding_id = ?", (wedding["id"],))
        photos = rows(
            conn,
            "SELECT * FROM photos WHERE wedding_id = ? AND guest_upload = 0 AND moderation = 'approved' ORDER BY final_rank DESC LIMIT 24",
            (wedding["id"],),
        )
        wedding["photos"] = photos
    return wedding


@app.patch("/api/weddings/{slug}")
def update_wedding(slug: str, body: WeddingUpdate):
    data = body.model_dump(exclude_none=True)
    if not data:
        return get_wedding(slug)
    fields = []
    values = []
    for k, v in data.items():
        fields.append(f"{k} = ?")
        values.append(json.dumps(v) if isinstance(v, dict) else v)
    values.append(slug)
    with db() as conn:
        conn.execute(f"UPDATE weddings SET {', '.join(fields)} WHERE slug = ?", values)
    return get_wedding(slug)


@app.get("/api/weddings/{slug}/stats")
def wedding_stats(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        wid = wedding["id"]
        parties = rows(conn, "SELECT * FROM parties WHERE wedding_id = ?", (wid,))
        guests = rows(conn, "SELECT * FROM guests WHERE wedding_id = ?", (wid,))
        photos = rows(conn, "SELECT * FROM photos WHERE wedding_id = ?", (wid,))
        gifts = rows(conn, "SELECT * FROM gifts WHERE wedding_id = ?", (wid,))
        notifs = rows(conn, "SELECT * FROM notifications WHERE wedding_id = ?", (wid,))
    attending = [g for g in guests if g.get("is_attending") == 1]
    declined = [g for g in guests if g.get("is_attending") == 0]
    pending = [g for g in guests if g.get("is_attending") is None]
    meals = {}
    dietary = []
    for g in attending:
        if g.get("meal"):
            meals[g["meal"]] = meals.get(g["meal"], 0) + 1
        if g.get("dietary") and g["dietary"] not in ("None", None, ""):
            dietary.append({"name": g["name"], "dietary": g["dietary"]})
    return {
        "parties": len(parties),
        "guests": len(guests),
        "attending": len(attending),
        "declined": len(declined),
        "pending": len(pending),
        "replied_parties": sum(1 for p in parties if p.get("has_responded")),
        "photos": len(photos),
        "curated_photos": sum(1 for p in photos if p.get("curated")),
        "pending_moderation": sum(1 for p in photos if p.get("moderation") == "pending"),
        "gifts_total": round(sum(g.get("amount") or 0 for g in gifts), 2),
        "notifications_sent": len(notifs),
        "meals": meals,
        "dietary": dietary,
        "by_tier": {
            t: sum(1 for p in parties if p.get("tier") == t) for t in ["A", "B", "C"]
        },
        "rsvp_by_status": {
            s: sum(1 for p in parties if p.get("status") == s) for s in ["pending", "invited", "replied"]
        },
    }


@app.get("/api/weddings/{slug}/events")
def list_events(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        return rows(conn, "SELECT * FROM events WHERE wedding_id = ? ORDER BY sort_order", (wedding["id"],))


@app.post("/api/weddings/{slug}/events")
def create_event(slug: str, body: EventBody):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        conn.execute(
            """
            INSERT INTO events (wedding_id, name, date, start_time, end_time, venue, address, description, dress_code)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (wedding["id"], body.name, body.date, body.start_time, body.end_time, body.venue, body.address, body.description, body.dress_code),
        )
        eid = conn.execute("SELECT last_insert_rowid()").fetchone()[0]
        return one(conn, "SELECT * FROM events WHERE id = ?", (eid,))


@app.get("/api/weddings/{slug}/guests")
def list_guests(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        parties = rows(conn, "SELECT * FROM parties WHERE wedding_id = ? ORDER BY tier, party_name", (wedding["id"],))
        guests = rows(conn, "SELECT * FROM guests WHERE wedding_id = ?", (wedding["id"],))
    by_party = {}
    for g in guests:
        by_party.setdefault(g["party_id"], []).append(g)
    for p in parties:
        p["guests"] = by_party.get(p["id"], [])
    return parties


@app.post("/api/weddings/{slug}/guests")
def add_party(slug: str, body: PartyBody):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        code = secrets.token_hex(4).upper()
        conn.execute(
            """
            INSERT INTO parties (wedding_id, party_name, email, phone, tier, status, invite_code)
            VALUES (?, ?, ?, ?, ?, 'pending', ?)
            """,
            (wedding["id"], body.party_name, body.email, body.phone, body.tier, code),
        )
        pid = conn.execute("SELECT last_insert_rowid()").fetchone()[0]
        for g in body.guests:
            name = g if isinstance(g, str) else g.get("name")
            plus = 0 if isinstance(g, str) else int(bool(g.get("is_plus_one")))
            conn.execute(
                "INSERT INTO guests (party_id, wedding_id, name, is_plus_one) VALUES (?, ?, ?, ?)",
                (pid, wedding["id"], name, plus),
            )
        party = one(conn, "SELECT * FROM parties WHERE id = ?", (pid,))
        party["guests"] = rows(conn, "SELECT * FROM guests WHERE party_id = ?", (pid,))
        return party


@app.post("/api/rsvp/search")
def rsvp_search(body: RsvpSearch):
    with db() as conn:
        wedding = one(conn, "SELECT id, slug FROM weddings WHERE slug = ?", (body.slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        party = None
        if body.code:
            party = one(
                conn,
                "SELECT * FROM parties WHERE wedding_id = ? AND UPPER(invite_code) = UPPER(?)",
                (wedding["id"], body.code.strip()),
            )
        elif body.name:
            q = f"%{body.name.strip().lower()}%"
            party = one(
                conn,
                """
                SELECT p.* FROM parties p
                JOIN guests g ON g.party_id = p.id
                WHERE p.wedding_id = ? AND (LOWER(g.name) LIKE ? OR LOWER(p.party_name) LIKE ?)
                """,
                (wedding["id"], q, q),
            )
        if not party:
            raise HTTPException(404, "Invitation not found")
        party["guests"] = rows(conn, "SELECT * FROM guests WHERE party_id = ?", (party["id"],))
        party["events"] = rows(conn, "SELECT * FROM events WHERE wedding_id = ? ORDER BY sort_order", (wedding["id"],))
        return party


@app.post("/api/rsvp/submit")
def rsvp_submit(body: RsvpSubmit):
    with db() as conn:
        party = one(conn, "SELECT * FROM parties WHERE id = ?", (body.party_id,))
        if not party:
            raise HTTPException(404, "Party not found")
        conn.execute(
            """
            UPDATE parties SET email = COALESCE(?, email), phone = COALESCE(?, phone),
            message = ?, has_responded = 1, status = 'replied' WHERE id = ?
            """,
            (body.email, body.phone, body.message, body.party_id),
        )
        for g in body.guests:
            conn.execute(
                "UPDATE guests SET is_attending = ?, meal = ?, dietary = ?, events = ? WHERE id = ?",
                (
                    1 if g.get("is_attending") else 0,
                    g.get("meal"),
                    g.get("dietary"),
                    json.dumps(g.get("events") or []),
                    g["id"],
                ),
            )
        updated = one(conn, "SELECT * FROM parties WHERE id = ?", (body.party_id,))
        updated["guests"] = rows(conn, "SELECT * FROM guests WHERE party_id = ?", (body.party_id,))
        return updated


@app.get("/api/weddings/{slug}/photos")
def list_photos(slug: str, moment: Optional[str] = None, cluster: Optional[str] = None, guest: Optional[int] = None):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        sql = "SELECT * FROM photos WHERE wedding_id = ?"
        params = [wedding["id"]]
        if moment:
            sql += " AND moment = ?"
            params.append(moment)
        if guest is not None:
            sql += " AND guest_upload = ?"
            params.append(guest)
        sql += " ORDER BY final_rank DESC"
        photos = rows(conn, sql, params)
        if cluster:
            photos = [p for p in photos if cluster in (p.get("faces") or [])]
        return photos


@app.post("/api/weddings/{slug}/photos")
async def upload_photos(
    slug: str,
    files: list[UploadFile] = File(...),
    guest_upload: int = Form(0),
    caption_style: str = Form("cinematic"),
):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        album = one(conn, "SELECT id FROM albums WHERE wedding_id = ? ORDER BY id LIMIT 1", (wedding["id"],))
        album_id = album["id"] if album else None
        saved = []
        for f in files:
            raw = await f.read()
            ext = Path(f.filename or "photo.jpg").suffix or ".jpg"
            name = f"{uuid.uuid4().hex}{ext}"
            dest = UPLOAD_DIR / name
            dest.write_bytes(raw)
            analysis = analyze_image(raw, f.filename or name)
            caption = generate_caption(analysis["moment"], analysis["faces"], caption_style)
            url = f"/uploads/{name}"
            conn.execute(
                """
                INSERT INTO photos (
                    wedding_id, album_id, filename, url, moment, caption, caption_style,
                    quality_score, aesthetic_score, blur_score, exposure_score, final_rank,
                    faces, cluster_ids, curated, guest_upload, moderation
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    wedding["id"],
                    album_id,
                    name,
                    url,
                    analysis["moment"],
                    caption,
                    caption_style,
                    analysis["quality_score"],
                    analysis["aesthetic_score"],
                    analysis["blur_score"],
                    analysis["exposure_score"],
                    analysis["final_rank"],
                    json.dumps(analysis["faces"]),
                    json.dumps([]),
                    analysis["curated"],
                    guest_upload,
                    "pending" if guest_upload else "approved",
                ),
            )
            pid = conn.execute("SELECT last_insert_rowid()").fetchone()[0]
            saved.append(one(conn, "SELECT * FROM photos WHERE id = ?", (pid,)))
        photos = rows(conn, "SELECT * FROM photos WHERE wedding_id = ?", (wedding["id"],))
        clusters = cluster_faces(photos)
        conn.execute("DELETE FROM face_clusters WHERE wedding_id = ?", (wedding["id"],))
        for c in clusters:
            conn.execute(
                "INSERT INTO face_clusters (wedding_id, label, photo_count, thumbnail) VALUES (?, ?, ?, ?)",
                (wedding["id"], c["label"], c["photo_count"], c["thumbnail"]),
            )
        return {"photos": saved, "clusters": clusters}


@app.post("/api/photos/{photo_id}/caption")
def recaption(photo_id: int, body: CaptionBody):
    with db() as conn:
        photo = one(conn, "SELECT * FROM photos WHERE id = ?", (photo_id,))
        if not photo:
            raise HTTPException(404, "Photo not found")
        caption = generate_caption(photo.get("moment") or "Portraits", photo.get("faces") or [], body.style)
        conn.execute("UPDATE photos SET caption = ?, caption_style = ? WHERE id = ?", (caption, body.style, photo_id))
        return one(conn, "SELECT * FROM photos WHERE id = ?", (photo_id,))


@app.post("/api/photos/{photo_id}/react")
def react_photo(photo_id: int, body: ReactionBody):
    with db() as conn:
        photo = one(conn, "SELECT * FROM photos WHERE id = ?", (photo_id,))
        if not photo:
            raise HTTPException(404, "Photo not found")
        conn.execute(
            "INSERT INTO reactions (photo_id, emoji, guest_name) VALUES (?, ?, ?)",
            (photo_id, body.emoji, body.guest_name),
        )
        conn.execute("UPDATE photos SET reaction_count = reaction_count + 1 WHERE id = ?", (photo_id,))
        return one(conn, "SELECT * FROM photos WHERE id = ?", (photo_id,))


@app.patch("/api/photos/{photo_id}")
def moderate_photo(photo_id: int, body: PhotoModeration):
    with db() as conn:
        photo = one(conn, "SELECT * FROM photos WHERE id = ?", (photo_id,))
        if not photo:
            raise HTTPException(404, "Photo not found")
        curated = body.curated if body.curated is not None else photo.get("curated")
        conn.execute(
            "UPDATE photos SET moderation = ?, curated = ? WHERE id = ?",
            (body.moderation, curated, photo_id),
        )
        return one(conn, "SELECT * FROM photos WHERE id = ?", (photo_id,))


@app.get("/api/weddings/{slug}/clusters")
def list_clusters(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        return rows(conn, "SELECT * FROM face_clusters WHERE wedding_id = ?", (wedding["id"],))


@app.get("/api/weddings/{slug}/albums")
def list_albums(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        albums = rows(conn, "SELECT * FROM albums WHERE wedding_id = ?", (wedding["id"],))
        for a in albums:
            a["photos"] = rows(
                conn,
                "SELECT * FROM photos WHERE album_id = ? AND curated = 1 AND moderation = 'approved' ORDER BY final_rank DESC",
                (a["id"],),
            )
            a["page_count"] = max(a.get("page_count") or 0, len(a["photos"]))
        return albums


@app.post("/api/weddings/{slug}/albums")
def create_album(slug: str, body: AlbumCreate):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        conn.execute(
            """
            INSERT INTO albums (wedding_id, title, type, status, caption_style, print_format, share_token)
            VALUES (?, ?, ?, 'draft', ?, ?, ?)
            """,
            (wedding["id"], body.title, body.type, body.caption_style, body.print_format, secrets.token_hex(8)),
        )
        aid = conn.execute("SELECT last_insert_rowid()").fetchone()[0]
        return one(conn, "SELECT * FROM albums WHERE id = ?", (aid,))


@app.get("/api/albums/{album_id}/flipbook")
def album_flipbook(album_id: int):
    with db() as conn:
        album = one(conn, "SELECT * FROM albums WHERE id = ?", (album_id,))
        if not album:
            raise HTTPException(404, "Album not found")
        photos = rows(conn, "SELECT * FROM photos WHERE album_id = ? AND curated = 1 AND moderation = 'approved'", (album_id,))
        sequenced = sequence_album(photos)
        pages = []
        cover = sequenced[0] if sequenced else None
        pages.append({"type": "cover", "photo": cover, "title": album["title"]})
        for i in range(0, len(sequenced), 2):
            pages.append(
                {
                    "type": "spread",
                    "left": sequenced[i],
                    "right": sequenced[i + 1] if i + 1 < len(sequenced) else None,
                }
            )
        pages.append({"type": "end", "title": "Printed with Lumina"})
        album["pages"] = pages
        return album


@app.get("/api/weddings/{slug}/registry")
def list_registry(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        items = rows(conn, "SELECT * FROM registry_items WHERE wedding_id = ?", (wedding["id"],))
        gifts = rows(conn, "SELECT * FROM gifts WHERE wedding_id = ? ORDER BY created_at DESC", (wedding["id"],))
        return {"items": items, "gifts": gifts}


@app.post("/api/weddings/{slug}/registry/contribute")
def contribute(slug: str, body: RegistryContribute):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        item = one(conn, "SELECT * FROM registry_items WHERE id = ? AND wedding_id = ?", (body.item_id, wedding["id"]))
        if not item:
            raise HTTPException(404, "Item not found")
        conn.execute(
            "INSERT INTO gifts (wedding_id, item_id, guest_name, amount, message) VALUES (?, ?, ?, ?, ?)",
            (wedding["id"], body.item_id, body.guest_name, body.amount, body.message),
        )
        conn.execute("UPDATE registry_items SET funded = funded + ? WHERE id = ?", (body.amount, body.item_id))
        return one(conn, "SELECT * FROM registry_items WHERE id = ?", (body.item_id,))


@app.get("/api/weddings/{slug}/campaigns")
def list_campaigns(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        return rows(conn, "SELECT * FROM campaigns WHERE wedding_id = ?", (wedding["id"],))


@app.post("/api/weddings/{slug}/campaigns/send")
def send_campaign(slug: str, body: CampaignSend):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        campaign = one(conn, "SELECT * FROM campaigns WHERE id = ? AND wedding_id = ?", (body.campaign_id, wedding["id"]))
        if not campaign:
            raise HTTPException(404, "Campaign not found")
        if body.party_ids:
            qmarks = ",".join("?" * len(body.party_ids))
            parties = rows(conn, f"SELECT * FROM parties WHERE wedding_id = ? AND id IN ({qmarks})", [wedding["id"], *body.party_ids])
        else:
            parties = rows(conn, "SELECT * FROM parties WHERE wedding_id = ?", (wedding["id"],))
        sent = []
        for p in parties:
            for ch in body.channels:
                recipient = p.get("email") if ch == "email" else p.get("phone")
                if not recipient:
                    continue
                conn.execute(
                    """
                    INSERT INTO notifications (wedding_id, party_id, campaign_id, channel, recipient, subject, body, status)
                    VALUES (?, ?, ?, ?, ?, ?, ?, 'sent')
                    """,
                    (
                        wedding["id"],
                        p["id"],
                        campaign["id"],
                        ch,
                        recipient,
                        campaign.get("subject") if ch == "email" else "",
                        campaign.get("body") if ch == "email" else campaign.get("sms_body"),
                    ),
                )
                sent.append({"party": p["party_name"], "channel": ch, "recipient": recipient, "status": "sent"})
        conn.execute(
            "UPDATE campaigns SET sent_count = sent_count + ?, status = 'sent' WHERE id = ?",
            (len(sent), campaign["id"]),
        )
        return {"sent": sent, "count": len(sent), "campaign": campaign["name"]}


@app.get("/api/weddings/{slug}/notifications")
def list_notifications(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        return rows(conn, "SELECT * FROM notifications WHERE wedding_id = ? ORDER BY created_at DESC LIMIT 80", (wedding["id"],))


@app.post("/api/weddings/{slug}/print-orders")
def create_print_order(slug: str, body: PrintOrderBody):
    prices = {"linen-hardcover": 189, "layflat": 249, "accordion": 129, "box-set": 320}
    unit = prices.get(body.format, 189)
    paper_add = 28 if body.paper == "cotton-rag" else 0
    total = (unit + paper_add) * body.quantity
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        conn.execute(
            """
            INSERT INTO print_orders (wedding_id, album_id, format, paper, quantity, status, total, shipping_name, shipping_address)
            VALUES (?, ?, ?, ?, ?, 'processing', ?, ?, ?)
            """,
            (wedding["id"], body.album_id, body.format, body.paper, body.quantity, total, body.shipping_name, body.shipping_address),
        )
        oid = conn.execute("SELECT last_insert_rowid()").fetchone()[0]
        return one(conn, "SELECT * FROM print_orders WHERE id = ?", (oid,))


@app.get("/api/weddings/{slug}/print-orders")
def list_print_orders(slug: str):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        return rows(conn, "SELECT * FROM print_orders WHERE wedding_id = ? ORDER BY created_at DESC", (wedding["id"],))


@app.get("/api/ai/curate/{slug}")
def run_curation(slug: str, style: str = "cinematic"):
    with db() as conn:
        wedding = one(conn, "SELECT id FROM weddings WHERE slug = ?", (slug,))
        if not wedding:
            raise HTTPException(404, "Wedding not found")
        photos = rows(conn, "SELECT * FROM photos WHERE wedding_id = ?", (wedding["id"],))
        for p in photos:
            cap = generate_caption(p.get("moment") or "Portraits", p.get("faces") or [], style)
            conn.execute("UPDATE photos SET caption = ?, caption_style = ? WHERE id = ?", (cap, style, p["id"]))
        photos = rows(conn, "SELECT * FROM photos WHERE wedding_id = ?", (wedding["id"],))
        clusters = cluster_faces(photos)
        sequenced = sequence_album([p for p in photos if p.get("curated")])
        moments = {}
        for p in sequenced:
            moments.setdefault(p.get("moment") or "Other", []).append(p)
        return {
            "style": style,
            "total": len(photos),
            "curated": len(sequenced),
            "clusters": clusters,
            "moments": {k: len(v) for k, v in moments.items()},
            "sequence": sequenced[:40],
        }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=3001, reload=True)
