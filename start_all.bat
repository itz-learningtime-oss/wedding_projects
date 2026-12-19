@echo off
title Wedding Servers - Starting Both...
echo ========================================
echo   Starting BOTH wedding servers...
echo   check_now_arena  → http://localhost:3000
echo   Wedding Studio   → http://localhost:3001
echo ========================================
echo.

start "check_now_arena - 3000" cmd /c "cd /d G:\wedding_projects\check_now_arena && npx next dev -p 3000"
start "Wedding Studio - 3001" cmd /c "cd /d G:\wedding_projects\1 && npx next dev -p 3001"

echo Both servers started!
echo Close this window or press Ctrl+C to stop.
pause
