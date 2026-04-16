@echo off
REM Quick start script for Windows

echo ================================
echo User Management System - Quick Start
echo ================================
echo.

REM Check Node.js
where node >nul 2>nul
if errorlevel 1 (
    echo Error: Node.js is not installed
    echo Please install from https://nodejs.org
    exit /b 1
)

echo Node.js version: 
node --version
echo npm version:
npm --version
echo.

REM Backend setup
echo Preparing backend...
cd backend

if not exist ".env" (
    echo Creating .env from .env.example...
    copy .env.example .env
    echo Warning: Edit backend\.env with your MongoDB URI
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo Backend ready
echo.

REM Frontend setup
echo Preparing frontend...
cd ..\frontend

if not exist ".env" (
    copy .env.example .env
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
)

echo Frontend ready
echo.

echo ================================
echo Setup complete!
echo ================================
echo.
echo Next steps:
echo.
echo Terminal 1 - Backend:
echo   cd backend
echo   npm run seed    (Optional: seed demo users)
echo   npm run dev
echo.
echo Terminal 2 - Frontend:
echo   cd frontend
echo   npm run dev
echo.
echo Then open: http://localhost:5173
echo.
echo Demo Credentials:
echo   Admin:   admin@example.com / admin123456
echo   Manager: manager@example.com / manager123456
echo   User:    user1@example.com / user123456
echo.
