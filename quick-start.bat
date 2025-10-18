@echo off
REM PaerPodcast Quick Start Script for Windows
REM This script sets up and launches the entire platform

echo.
echo ╔═══════════════════════════════════════════════════════╗
echo ║                                                       ║
echo ║   🎧 PAERPODCAST - QUICK START                       ║
echo ║   Setting up your hackathon-winning platform...      ║
echo ║                                                       ║
echo ╚═══════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Node.js is not installed. Please install Node.js 18+ first.
    pause
    exit /b 1
)

echo 📦 Installing dependencies...
echo.

REM Install root dependencies
echo → Installing root dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install root dependencies
    pause
    exit /b 1
)

REM Install frontend dependencies
echo → Installing frontend dependencies...
cd frontend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install frontend dependencies
    cd ..
    pause
    exit /b 1
)
cd ..

REM Install backend dependencies
echo → Installing backend dependencies...
cd backend
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install backend dependencies
    cd ..
    pause
    exit /b 1
)
cd ..

REM Create necessary directories
echo.
echo 📁 Creating storage directories...
if not exist "storage\uploads" mkdir storage\uploads
if not exist "storage\projects" mkdir storage\projects
if not exist "logs" mkdir logs

REM Check if .env exists
if not exist ".env" (
    echo ⚠️  .env file not found. Creating from example...
    (
        echo NODE_ENV=development
        echo PORT=5000
        echo FRONTEND_URL=http://localhost:3000
        echo OPENAI_API_KEY=your_openai_api_key_here
        echo LOG_LEVEL=info
    ) > .env
    echo ✓ Created .env file. Please add your OpenAI API key.
)

echo.
echo ╔═══════════════════════════════════════════════════════╗
echo ║                                                       ║
echo ║   ✅ SETUP COMPLETE!                                  ║
echo ║                                                       ║
echo ║   Your PaerPodcast platform is ready to launch!      ║
echo ║                                                       ║
echo ╚═══════════════════════════════════════════════════════╝
echo.
echo 🚀 To start the application:
echo.
echo    npm run dev
echo.
echo 📱 Then open your browser:
echo.
echo    Frontend: http://localhost:3000
echo    Backend:  http://localhost:5000
echo.
echo 📚 For more information:
echo.
echo    - README.md
echo    - FINAL_SETUP.md
echo    - HACKATHON_ROADMAP.md
echo.
echo Good luck with your hackathon! 🏆
echo.
pause
