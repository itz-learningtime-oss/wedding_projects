# Lumina

Wedding OS and AI photo-album studio. Public site, guest RSVP, registry, campaigns (email + SMS), admin desk, digital flipbook, and print-on-demand.

## Stack

- Frontend: React + Vite (port 5173)
- Backend: FastAPI + SQLite (port 3001)
- Reverse proxy: Vite `/api` and `/uploads` -> backend

## Run

```bash
# Backend
cd backend
pip install --break-system-packages -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 3001

# Frontend
cd frontend
npm install
npm run dev
```

Demo wedding: `/w/elena-and-james`

Admin: `admin@lumina.studio` / `lumina`

RSVP codes: `ROSSI-A1`, `CALDER-A1`, `MEHTA-A3`
