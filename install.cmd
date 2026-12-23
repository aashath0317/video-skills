@echo off
setlocal
set "SRC=%~dp0skills"
set "DST=%USERPROFILE%\.claude\skills"
if not exist "%SRC%\mgd\SKILL.md" (
  echo Please unzip the whole file first, then double-click install.cmd in the unzipped folder.
  if not "%1"=="/q" pause
  exit /b 1
)
set "OLD=%USERPROFILE%\.claude\skills-old-%RANDOM%"
for %%S in (mgd easy-saas-film html-to-ae-video) do (
  if exist "%DST%\%%S\" (
    echo Keeping your older %%S in "%OLD%"
    robocopy "%DST%\%%S" "%OLD%\%%S" /E /NFL /NDL /NJH /NJS /NP >nul
  )
  robocopy "%SRC%\%%S" "%DST%\%%S" /E /NFL /NDL /NJH /NJS /NP >nul
  if errorlevel 8 (
    echo Could not copy %%S. Close Claude and try again.
    if not "%1"=="/q" pause
    exit /b 1
  )
  echo Installed %%S
)
echo.
echo Done. Open a NEW Claude Code session and say:  Set up mgd on this PC
if not "%1"=="/q" pause
exit /b 0
