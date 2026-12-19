import hashlib
import math
import random
from io import BytesIO

from PIL import Image, ImageFilter, ImageStat

MOMENTS = [
    "Getting Ready",
    "First Look",
    "Ceremony",
    "Portraits",
    "Details",
    "Tablescape",
    "Cocktail Hour",
    "Dinner",
    "Dancing",
    "Guests",
    "Farewell",
]

CAPTION_BANK = {
    "cinematic": [
        "Light finds them before the guests do.",
        "A still from a film that has not been made yet.",
        "Gold hour writes the first line of the night.",
        "The garden holds its breath, then lets go.",
        "Hands, rings, and the hush after yes.",
        "Candlelight turning conversation into film stills.",
        "The aisle remembers every step.",
        "A frame that will outlive the evening.",
        "Silk, stone, and a single sprig of olive.",
        "The night follows wherever they lead.",
    ],
    "poetic": [
        "Two names becoming one weather.",
        "Lemon trees keep the vows they overhear.",
        "She arrives like a held note.",
        "He looks as if the century paused.",
        "Petals invent a softer grammar.",
        "The table is a river of linen and laughter.",
        "Dusk loans them its last color.",
        "Joy, unhurried, finds a chair.",
        "A lifetime folds itself into this hour.",
        "The photograph already knows the ending.",
    ],
    "documentary": [
        "Guests gather as the quartet tunes.",
        "The couple signs, then looks up at the same time.",
        "Children chase petals along the terrace.",
        "Service begins; glasses lift in the second row.",
        "First dance, unchoreographed after bar eight.",
        "Family portraits, then the informal ones that matter.",
        "The cake is cut later than planned, as it should be.",
        "Late tables, jackets off, stories longer.",
        "A quiet corridor between two loud rooms.",
        "Morning light on yesterday's flowers.",
    ],
}

FACE_LABELS = ["Elena", "James", "Chiara", "Marco", "Priya", "Amelia", "Daniel", "Guest"]


def _hash_seed(data: bytes) -> int:
    return int(hashlib.md5(data).hexdigest()[:8], 16)


def analyze_image(file_bytes: bytes, filename: str = "") -> dict:
    rng = random.Random(_hash_seed(file_bytes[:4096] + filename.encode()))
    quality = 0.72
    aesthetic = 0.7
    blur = 0.25
    exposure = 0.75
    width = 1600
    height = 1066

    try:
        img = Image.open(BytesIO(file_bytes)).convert("RGB")
        width, height = img.size
        gray = img.convert("L")
        stat = ImageStat.Stat(gray)
        mean = stat.mean[0] / 255.0
        exposure = max(0.15, min(0.98, 1.0 - abs(mean - 0.52) * 1.6))
        edges = gray.filter(ImageFilter.FIND_EDGES)
        edge_mean = ImageStat.Stat(edges).mean[0]
        blur = max(0.05, min(0.85, 1.0 - min(edge_mean / 40.0, 1.0)))
        sharpness = 1.0 - blur
        resolution = min(1.0, math.sqrt(width * height) / 1800.0)
        quality = round(0.35 * sharpness + 0.3 * exposure + 0.35 * resolution, 3)
        aesthetic = round(min(0.98, quality * 0.7 + rng.uniform(0.15, 0.32)), 3)
    except Exception:
        quality = round(rng.uniform(0.55, 0.95), 3)
        aesthetic = round(rng.uniform(0.5, 0.94), 3)
        blur = round(rng.uniform(0.08, 0.4), 3)
        exposure = round(rng.uniform(0.6, 0.95), 3)

    final_rank = round(0.4 * quality + 0.45 * aesthetic + 0.15 * (1 - blur), 3)
    moment = rng.choice(MOMENTS)
    n_faces = rng.randint(0, 3)
    faces = rng.sample(FACE_LABELS, k=n_faces) if n_faces else []
    return {
        "quality_score": quality,
        "aesthetic_score": aesthetic,
        "blur_score": round(blur, 3),
        "exposure_score": round(exposure, 3),
        "final_rank": final_rank,
        "width": width,
        "height": height,
        "moment": moment,
        "faces": faces,
        "curated": 1 if final_rank >= 0.72 else 0,
    }


def generate_caption(moment: str, faces: list, style: str = "cinematic") -> str:
    bank = CAPTION_BANK.get(style, CAPTION_BANK["cinematic"])
    key = f"{moment}|{','.join(faces)}|{style}"
    rng = random.Random(_hash_seed(key.encode()))
    base = rng.choice(bank)
    if faces:
        who = " and ".join(faces[:2])
        if style == "documentary":
            return f"{who} during {moment.lower()}. {base}"
        if style == "poetic":
            return f"{who}, {moment.lower()} — {base[0].lower() + base[1:]}"
        return f"{base.rstrip('.')} — {who}, {moment.lower()}."
    return f"{base.rstrip('.')} ({moment})."


def cluster_faces(photos: list) -> list:
    buckets = {}
    for photo in photos:
        faces = photo.get("faces") or []
        for face in faces:
            buckets.setdefault(face, []).append(photo)
    clusters = []
    for i, (label, items) in enumerate(sorted(buckets.items()), start=1):
        thumb = items[0].get("url", "")
        clusters.append(
            {
                "id": i,
                "label": label,
                "photo_count": len(items),
                "thumbnail": thumb,
            }
        )
    return clusters


def sequence_album(photos: list) -> list:
    moment_order = {m: i for i, m in enumerate(MOMENTS)}
    ranked = sorted(
        photos,
        key=lambda p: (moment_order.get(p.get("moment") or "", 99), -(p.get("final_rank") or 0)),
    )
    return ranked
