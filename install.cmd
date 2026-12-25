@echo off
setlocal
set "SRC=%~dp0skills"
set "OLD=%USERPROFILE%\video-skills-old-%RANDOM%"
if not exist "%SRC%\mgd\SKILL.md" (
  echo Please unzip the whole file first, then double-click install.cmd in the unzipped folder.
  if not "%1"=="/q" pause
  exit /b 1
)
for %%D in (.claude .agents) do for %%S in (mgd easy-saas-film html-to-ae-video logo-promo 3d-brand-film) do (
  if exist "%USERPROFILE%\%%D\skills\%%S\" robocopy "%USERPROFILE%\%%D\skills\%%S" "%OLD%\%%D\%%S" /E /NFL /NDL /NJH /NJS /NP >nul
  robocopy "%SRC%\%%S" "%USERPROFILE%\%%D\skills\%%S" /E /NFL /NDL /NJH /NJS /NP >nul
  if errorlevel 8 (
    echo Could not copy %%S. Close Claude and ChatGPT, then try again.
    if not "%1"=="/q" pause
    exit /b 1
  )
)
set "FD=%LOCALAPPDATA%\Microsoft\Windows\Fonts"
if not exist "%FD%" mkdir "%FD%"
for %%W in (Regular Medium SemiBold Bold) do call :font "%SRC%\easy-saas-film\starter\fonts\DMSans24pt-%%W.ttf" "DM Sans 24pt %%W (TrueType)"
if not exist "%FD%\Inter-VariableFont_opsz,wght.ttf" for %%W in (Regular Medium SemiBold Bold) do call :font "%SRC%\easy-saas-film\starter-art\fonts\Inter-%%W.ttf" "Inter %%W (TrueType)"
echo Installed for Claude Code:              %USERPROFILE%\.claude\skills
echo Installed for ChatGPT app and Codex:    %USERPROFILE%\.agents\skills
if exist "%OLD%\" echo Your older copy is kept in:              %OLD%
echo.
echo Next: double-click install-programs.cmd (only needed once per PC).
if not "%1"=="/q" pause
exit /b 0

:font
if exist "%FD%\%~nx1" exit /b 0
copy /y "%~1" "%FD%\" >nul
reg add "HKCU\Software\Microsoft\Windows NT\CurrentVersion\Fonts" /v "%~2" /t REG_SZ /d "%FD%\%~nx1" /f >nul
echo Font installed: %~2
exit /b 0
