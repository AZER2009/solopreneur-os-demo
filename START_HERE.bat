@echo off
TITLE AI Agency & Solopreneur OS - 1-Click Starter
echo ========================================================
echo   AI Agency & Solopreneur OS - Launching Local App...
echo ========================================================
if not exist node_modules (
    echo Installing dependencies...
    npm install
)
echo Starting development server on http://localhost:4321 ...
npm run dev
pause
