@echo off
setlocal
set "SRC=%~dp0skills"
set "OLD=%USERPROFILE%\video-skills-old-%RANDOM%"
if not exist "%SRC%\mgd\SKILL.md" (
  echo Please unzip the whole file first, then double-click install.cmd in the unzipped folder.
  if not "%1"=="/q" pause
  exit /b 1
)
for %%D in (.claude .agents) do for %%S in (mgd easy-saas-film html-to-ae-video) do (
  if exist "%USERPROFILE%\%%D\skills\%%S\" robocopy "%USERPROFILE%\%%D\skills\%%S" "%OLD%\%%D\%%S" /E /NFL /NDL /NJH /NJS /NP >nul
  robocopy "%SRC%\%%S" "%USERPROFILE%\%%D\skills\%%S" /E /NFL /NDL /NJH /NJS /NP >nul
  if errorlevel 8 (
    echo Could not copy %%S. Close Claude and ChatGPT, then try again.
    if not "%1"=="/q" pause
    exit /b 1
  )
)
echo Installed for Claude Code:              %USERPROFILE%\.claude\skills
echo Installed for ChatGPT app and Codex:    %USERPROFILE%\.agents\skills
if exist "%OLD%\" echo Your older copy is kept in:              %OLD%
echo.
echo Next: double-click install-programs.cmd (only needed once per PC).
if not "%1"=="/q" pause
exit /b 0
