@echo off
chcp 65001 >nul
cd /d "%~dp0"
where npm >nul 2>nul
if errorlevel 1 (
  echo Máy chưa có Node.js. Hãy cài bản LTS tại https://nodejs.org rồi chạy lại file này.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Đang cài thư viện, lần đầu mất vài phút...
  call npm install
  if errorlevel 1 (
    echo Cài thư viện bị lỗi. Hãy gửi phần chữ phía trên cho Claude.
    pause
    exit /b 1
  )
)
start "" cmd /c "timeout /t 6 /nobreak >nul & start http://localhost:3000"
echo Website chạy tại http://localhost:3000. Đóng cửa sổ này để dừng.
call npm run dev
pause
