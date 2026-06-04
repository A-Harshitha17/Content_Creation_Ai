#!/bin/bash

echo ""
echo "╔══════════════════════════════════════╗"
echo "║   NexGen AI — Content Studio         ║"
echo "║   Starting all services...           ║"
echo "╚══════════════════════════════════════╝"
echo ""

# Check prerequisites
command -v python3 >/dev/null 2>&1 || { echo "❌ Python3 not found. Install from https://python.org"; exit 1; }
command -v node >/dev/null 2>&1 || { echo "❌ Node.js not found. Install from https://nodejs.org"; exit 1; }

# Start Backend
echo "🐍 Starting FastAPI backend..."
cd backend
if [ ! -d "venv" ]; then
  python3 -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt -q
uvicorn main:app --reload --port 8000 &
BACKEND_PID=$!
echo "✅ Backend running at http://localhost:8000"

# Start Frontend
echo ""
echo "⚛️  Starting React frontend..."
cd ../frontend
npm install -q
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend running at http://localhost:3000"

echo ""
echo "🎉 App is ready! Open: http://localhost:3000"
echo "📖 API Docs:         http://localhost:8000/docs"
echo ""
echo "Press Ctrl+C to stop all services."

# Wait for interrupt
trap "kill $BACKEND_PID $FRONTEND_PID; echo 'Stopped.'; exit" INT
wait
