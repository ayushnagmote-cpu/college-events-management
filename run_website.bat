@echo off
title College Events Management System Website
cd /d "%~dp0"
echo ====================================================================
echo   COLLEGE EVENTS MANAGEMENT SYSTEM (CAMPUS PULSE)
echo   Starting Local Web Server on http://localhost:3000 ...
echo ====================================================================
echo.
start "" "http://localhost:3000"
if exist "C:\Program Files\nodejs\node.exe" (
    "C:\Program Files\nodejs\node.exe" server.js
) else (
    node server.js
)
pause
