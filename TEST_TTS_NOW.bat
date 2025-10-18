@echo off
echo ========================================
echo Testing TTS System
echo ========================================
echo.

echo [1/3] Checking if backend is running...
curl -s http://localhost:5000/api/tts/status > nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Backend is not running!
    echo Please start backend first: cd backend ^&^& node server.js
    pause
    exit /b 1
)
echo ✓ Backend is running

echo.
echo [2/3] Checking TTS status...
curl -s http://localhost:5000/api/tts/status
echo.

echo.
echo [3/3] Testing TTS generation...
curl -X POST http://localhost:5000/api/tts/generate -H "Content-Type: application/json" -d "{\"text\":\"Hello, this is a test\",\"language\":\"hi\",\"gender\":\"female\"}"
echo.

echo.
echo ========================================
echo Test Complete!
echo ========================================
echo.
echo Now test in browser:
echo 1. Go to http://localhost:3000
echo 2. Open a project
echo 3. Press F12 to open console
echo 4. Select Hindi language
echo 5. Click Play button
echo 6. Watch console for TTS logs
echo.
pause
