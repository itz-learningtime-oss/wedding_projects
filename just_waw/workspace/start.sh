#!/bin/bash
# Start Lumina backend and frontend for local preview

cd "$(dirname "$0")/backend"
python3 -m uvicorn main:app --host 0.0.0.0 --port 3001 &
BACKEND_PID=$!

cd "$(dirname "$0")/frontend"
npm run dev

trap "kill $BACKEND_PID" EXIT
