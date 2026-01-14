@echo off
echo ========================================
echo Zomato Clone - Quick Start Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Check if MongoDB is running
echo Checking MongoDB connection...
timeout /t 2 /nobreak >nul

echo.
echo ========================================
echo Setting up Backend...
echo ========================================
cd backend

if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
) else (
    echo Backend dependencies already installed.
)

echo.
echo Seeding database with sample data...
call npm run seed

echo.
echo Starting backend server...
start "Zomato Backend" cmd /k "npm start"

cd ..

echo.
echo ========================================
echo Setting up Frontend...
echo ========================================
cd frontend

if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
) else (
    echo Frontend dependencies already installed.
)

echo.
echo Starting frontend development server...
timeout /t 3 /nobreak >nul
start "Zomato Frontend" cmd /k "npm start"

cd ..

echo.
echo ========================================
echo Application is starting!
echo ========================================
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause >nul
