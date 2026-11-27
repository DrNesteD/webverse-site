@echo off
chcp 65001 >nul
cd /d "%~dp0"
where docker >nul 2>nul
if errorlevel 1 (
  echo Docker Desktop نصب یا اجرا نشده است.
  echo برای اجرای همه سرویس ها Docker Desktop را نصب و باز کن.
  pause
  exit /b 1
)
echo در حال ساخت و اجرای همه سرویس های WebVerse...
docker compose up --build
pause
