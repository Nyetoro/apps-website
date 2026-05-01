@echo off
REM 
REM DevPortfolio - Quick Start for Windows
REM Just run this file to get started!
REM

cls
color 0A

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║                                                                ║
echo ║              🎉 DEVPORTFOLIO - QUICK START 🎉                ║
echo ║                                                                ║
echo ║                   Portfolio Website v1.0.0                    ║
echo ║                     Production Ready ✅                       ║
echo ║                                                                ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

REM Check current directory
cd /d "%~dp0"
echo Current directory: %CD%
echo.

REM Check if Node.js is installed
echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ❌ Node.js is NOT installed!
    echo.
    echo Download from: https://nodejs.org/
    echo Then run this file again.
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js installed
node --version
echo.

REM Check npm
echo Checking npm installation...
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm is NOT installed!
    pause
    exit /b 1
)

echo ✅ npm installed
npm --version
echo.

REM Install dependencies
echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║  Step 1: Installing dependencies...                           ║
echo ║  (This may take 1-2 minutes)                                  ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

call npm install
if errorlevel 1 (
    echo.
    echo ❌ npm install failed!
    echo.
    echo Try running these commands manually:
    echo   rm -r node_modules
    echo   npm install
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Dependencies installed!
echo.

REM Create logs directory
if not exist "logs" mkdir logs
echo ✅ Logs directory created

echo.
echo ╔════════════════════════════════════════════════════════════════╗
echo ║  Step 2: Starting server...                                   ║
echo ║  (Press Ctrl+C to stop)                                       ║
echo ╚════════════════════════════════════════════════════════════════╝
echo.

echo Opening portfolio in browser...
start "" "http://localhost:3000"

timeout /t 2 /nobreak

echo.
echo 🚀 Server starting...
echo.

REM Start server
call npm start

echo.
pause
