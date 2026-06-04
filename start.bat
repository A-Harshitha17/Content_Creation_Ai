@echo off
echo.
echo ==========================================
echo   NexGen AI - Content Studio
echo   Starting all services...
echo ==========================================
echo.

:: Start Backend
echo Starting FastAPI backend...
cd backend
if not exist venv (
  python -m venv venv
)
call venv\Scripts\activate
pip install -r requirements.txt -q
start "FastAPI Backend" cmd /k "uvicorn main:app --reload --port 8000"
echo Backend started at http://localhost:8000

:: Start Frontend
echo.
echo Starting React frontend...
cd ..\frontend
call npm install -q
start "React Frontend" cmd /k "npm run dev"
echo Frontend started at http://localhost:3000

echo.
echo App is ready! Open: http://localhost:3000
echo API Docs:           http://localhost:8000/docs
echo.
pause
