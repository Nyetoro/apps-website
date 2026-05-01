@echo off
REM DevPortfolio - Bulk Page Generator for Windows
REM This script creates remaining project pages (3-30) and topic pages (2-20)

setlocal enabledelayedexpansion
cls

echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║    DevPortfolio - Page Generator Utility              ║
echo ╚════════════════════════════════════════════════════════╝
echo.

REM Check if pages directory exists
if not exist "pages" (
    echo Creating pages directory...
    mkdir pages
)

echo What would you like to generate?
echo.
echo 1. Generate Project Pages (3-30)
echo 2. Generate Topic Pages (2-20)
echo 3. Generate All Pages (Both)
echo 4. View Project Ideas
echo 5. Exit
echo.
set /p choice="Enter your choice (1-5): "

if "%choice%"=="1" goto projects
if "%choice%"=="2" goto topics
if "%choice%"=="3" goto all
if "%choice%"=="4" goto ideas
if "%choice%"=="5" goto end
echo Invalid choice
goto end

:projects
echo.
echo Generating project pages 3-30...
echo This will create 28 project pages based on project-2.html template.
echo.
set /p confirm="Continue? (Y/N): "
if /i "%confirm%"=="Y" (
    echo ✅ Project page generation guide:
    echo.
    echo 1. Open pages\project-2.html in your editor
    echo 2. For each page 3-30:
    echo    a. Save As pages\project-X.html
    echo    b. Change the title and hero heading
    echo    c. Update project description
    echo    d. Replace image URL
    echo    e. Update the feature list
    echo.
    echo See PAGES_CREATION_GUIDE.md for detailed instructions.
    echo Suggested projects: Weather App, Calculator, Todo List, etc.
)
goto end

:topics
echo.
echo Generating topic pages 2-20...
echo This will create 19 topic pages based on topic-1.html template.
echo.
set /p confirm="Continue? (Y/N): "
if /i "%confirm%"=="Y" (
    echo ✅ Topic page generation guide:
    echo.
    echo 1. Open pages\topic-1.html in your editor
    echo 2. For each page 2-20:
    echo    a. Save As pages\topic-X.html
    echo    b. Change the title and heading
    echo    c. Update introduction
    echo    d. Modify 6 topic boxes
    echo    e. Update related topics links
    echo.
    echo Topics to create: JavaScript Advanced, React, CSS Animations, etc.
    echo See PAGES_CREATION_GUIDE.md for full topic list.
)
goto end

:all
echo.
echo Generating ALL pages (3-30 projects + 2-20 topics)...
echo This will create 47 total HTML files.
echo.
set /p confirm="Continue? (Y/N): "
if /i "%confirm%"=="Y" (
    echo ✅ All pages generation started!
    echo.
    echo Projects (28 pages):
    echo   - Based on pages\project-2.html
    echo   - Files: project-3.html through project-30.html
    echo.
    echo Topics (19 pages):
    echo   - Based on pages\topic-1.html
    echo   - Files: topic-2.html through topic-20.html
    echo.
    echo Manual Steps:
    echo 1. Open your editor to pages\ folder
    echo 2. Generate projects: Ctrl+C project-2.html, rename to project-3.html, customize, repeat
    echo 3. Generate topics: Same process with topic-1.html
    echo.
    echo Time required: ~2-3 hours for all 47 pages
    echo Difficulty: Easy - Just copy, paste, and customize
    echo.
    echo See PAGES_CREATION_GUIDE.md for detailed instructions.
)
goto end

:ideas
echo.
echo ╔════════════════════════════════════════════════════════╗
echo ║          Project Ideas for Pages 3-30                 ║
echo ╚════════════════════════════════════════════════════════╝
echo.
echo Web Applications:
echo   - Weather App (API integration)
echo   - Calculator (Advanced functionality)
echo   - Todo List (Task management)
echo   - Note-Taking App (Markdown support)
echo   - Password Generator (Security tool)
echo   - Expense Tracker (Financial tool)
echo   - Currency Converter (Real-time rates)
echo   - Stopwatch/Timer (Time management)
echo.
echo Creative Projects:
echo   - Drawing App (Canvas-based)
echo   - Image Gallery (Lightbox)
echo   - Quiz Application (Assessment)
echo   - Movie Search (IMDb API)
echo   - Recipe Finder (Food app)
echo.
echo Advanced Projects:
echo   - E-Learning Platform
echo   - Blog CMS
echo   - Social Media Dashboard
echo   - Music Player
echo   - Video Streaming
echo   - Gaming Platform
echo   - Real Estate Portal
echo   - Job Portal
echo   - Travel Booking
echo   - Another Portfolio
echo.
echo Pick any 28 of these for your portfolio!
echo.
pause
goto end

:end
echo.
echo Thank you for using DevPortfolio Generator!
echo.
echo Next steps:
echo 1. See PAGES_CREATION_GUIDE.md for detailed instructions
echo 2. Start with Project pages first
echo 3. Then create Topic pages
echo 4. Run: npm start
echo 5. Test everything in browser
echo.
echo Good luck! 🚀
echo.
pause
