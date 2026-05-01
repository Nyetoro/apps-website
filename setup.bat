@echo off
REM DevPortfolio Setup Script for Windows

cls
echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║       DevPortfolio - Setup ^& Installation             ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed.
    echo    Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js version:
node --version
echo.
echo ✅ npm version:
npm --version
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully!
echo.

REM Create logs directory
echo 📁 Creating logs directory...
if not exist "logs" mkdir logs
echo ✅ Logs directory created
echo.

REM Display startup instructions
echo ╔════════════════════════════════════════════════════════╗
echo ║          ✨ Setup Complete! Next Steps:               ║
echo ╚════════════════════════════════════════════════════════╝
echo.
echo 1. Start the backend server:
echo    npm start
echo.
echo 2. Open in your browser:
echo    http://localhost:3000
echo.
echo 3. For development (with auto-reload):
echo    npm run dev
echo.
echo 4. Check API health:
echo    http://localhost:3000/api/health
echo.
echo Happy coding! 🚀
echo.
pause
