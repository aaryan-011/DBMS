@echo off
title Cinevo - Movie Ticket Booking System
echo ============================================================
echo      Starting Movie Ticket Booking System (Full Stack)
echo ============================================================
echo.

:: Ensure Java and Maven paths are set
if not defined JAVA_HOME set "JAVA_HOME=C:\Program Files\Java\jdk-25"
set "PATH=%JAVA_HOME%\bin;C:\Maven\apache-maven-3.10.0\bin;%~dp0tools\node;%PATH%"

echo [1/2] Starting Spring Boot Backend (Port 8080)...
start "Cinevo Backend - Spring Boot" cmd /k "cd /d %~dp0backend && mvn spring-boot:run"

echo Waiting for backend initialization...
timeout /t 5 >nul

echo [2/2] Starting React + Vite Frontend (Port 3000)...
start "Cinevo Frontend - Vite" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo ============================================================
echo Cinevo is now running!
echo - Frontend Website: http://localhost:3000
echo - Backend API:      http://localhost:8080/api/movies
echo ============================================================
echo (Keep the two opened command prompt windows open while using the website)
echo You can close this window now.
pause
