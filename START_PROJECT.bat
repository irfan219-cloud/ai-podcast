@echo off
echo.
echo ========================================
echo   PaerPodcast - Starting...
echo ========================================
echo.
echo This will open 2 terminal windows:
echo   1. Backend Server (port 5000)
echo   2. Frontend App (port 3000)
echo.
echo Press any key to start...
pause >nul

echo.
echo Starting Backend Server...
start "PaerPodcast Backend" cmd /k "cd backend && node server.js"

echo Waiting 3 seconds...
timeout /t 3 /nobreak >nul

echo Starting Frontend...
start "PaerPodcast Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo   Both servers are starting!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Wait a few seconds, then open:
echo   http://localhost:3000
echo.
echo To stop: Close both terminal windows
echo.
pause
