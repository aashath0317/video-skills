@echo off
setlocal
where winget >nul 2>nul
if errorlevel 1 (
  echo winget is missing. Install "App Installer" from the Microsoft Store, then run this again.
  if not "%1"=="/q" pause
  exit /b 1
)
call :need "Node.js" "node --version" OpenJS.NodeJS.LTS
call :need "Python" "python --version" Python.Python.3.12
call :need "FFmpeg" "ffmpeg -version" Gyan.FFmpeg
call :need "Git" "git --version" Git.Git
echo.
echo Install these yourself if they are missing: Google Chrome, Adobe After Effects.
echo Then restart Claude or ChatGPT, open a NEW chat and say:  Set up mgd on this PC
if not "%1"=="/q" pause
exit /b 0

:need
%~2 >nul 2>nul
if not errorlevel 1 (
  echo %~1 is already here.
  exit /b 0
)
echo Installing %~1 ...
winget install --id %~3 -e
if errorlevel 1 echo %~1 was not installed. Try again, or install it by hand.
exit /b 0
