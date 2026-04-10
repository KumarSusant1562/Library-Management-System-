@echo off
echo ==========================================
echo  Starting Library Management System
echo ==========================================
echo.

echo Starting Backend Server...
start "Library Backend" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "Library Frontend" cmd /k "cd frontend && npm start"

echo.
echo ==========================================
echo  Servers Starting...
echo ==========================================
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.
echo Press any key to exit this window...
echo (The servers will continue running in separate windows)
pause >nul
