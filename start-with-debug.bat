@echo off
echo ========================================
echo   PaerPodcast - Debug Mode
echo ========================================
echo.

echo [1/3] Checking directories...
if not exist "backend\data" mkdir backend\data
if not exist "backend\uploads" mkdir backend\uploads
if not exist "backend\storage" mkdir backend\storage
if not exist "backend\logs" mkdir backend\logs
echo ✓ Directories ready
echo.

echo [2/3] Testing backend health...
timeout /t 2 /nobreak >nul
curl -s http://localhost:5000/health >nul 2>&1
if %errorlevel% equ 0 (
    echo ✓ Backend is already running
) else (
    echo ✗ Backend not running - Start it in another terminal:
    echo   cd backend
    echo   node server.js
)
echo.

echo [3/3] Testing upload endpoint...
curl -s http://localhost:5000/api/upload/test
echo.
echo.

echo ========================================
echo   Debug Checklist:
echo ========================================
echo.
echo [ ] Backend running on port 5000
echo [ ] Frontend running on port 3000
echo [ ] Health check passes
echo [ ] Upload test passes
echo [ ] Directories exist
echo.
echo To start:
echo   Terminal 1: cd backend ^&^& node server.js
echo   Terminal 2: cd frontend ^&^& npm run dev
echo.
echo For detailed debugging, see: DEBUG_UPLOAD.md
echo.
pause
