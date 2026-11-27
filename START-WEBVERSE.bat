@echo off
chcp 65001 >nul
cd /d "%~dp0frontend"
echo ==========================================
echo      WEBVERSE - Frontend Development
echo ==========================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js نصب نیست. نسخه LTS را از nodejs.org نصب کن.
  pause
  exit /b 1
)
if not exist node_modules (
  echo در حال نصب وابستگی های فرانت اند...
  call npm install
  if errorlevel 1 (
    echo نصب وابستگی ها ناموفق بود. اتصال اینترنت و npm را بررسی کن.
    pause
    exit /b 1
  )
)
call npm run dev
pause
