@echo off
set PATH=%PATH%;C:\Program Files\nodejs
cd /d "%~dp0"
start "ScoreByMota Dev" /B node node_modules\vite\bin\vite.js --host 0.0.0.0 --port 5174 --strictPort
echo ScoreByMota iniciado:
echo   URL:   http://localhost:5174
echo Cierra esta ventana para detener el servidor.
pause