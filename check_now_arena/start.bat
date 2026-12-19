@echo off
title Wedding Check Now Arena - Dev Server
echo ========================================
echo   Starting Check Now Arena...
echo   http://localhost:3000
echo ========================================
cd /d G:\wedding_projects\check_now_arena
set DATABASE_URL=postgresql://postgres:Vishesh@123@127.0.0.1:5432/app_db
npx next dev -p 3000
pause
