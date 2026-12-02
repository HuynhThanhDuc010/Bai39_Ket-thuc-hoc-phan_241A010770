@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Dang khoi dong may chu tinh tai http://localhost:8000
py -m http.server 8000
pause
