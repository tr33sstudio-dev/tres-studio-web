@echo off
title TR3S Studio - Portafolio web
cd /d "%~dp0"
if not exist node_modules (
  echo Instalando por primera vez, espere un momento...
  call npm install
)
echo.
echo El portafolio se abrira en el navegador.
echo Para verlo en un celular conectado al mismo wifi, use la direccion "Network" que aparece abajo.
echo Para cerrar, cierre esta ventana.
echo.
start "" http://localhost:5180
call npm run dev
