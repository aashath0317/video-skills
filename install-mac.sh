#!/bin/bash
# Installs the video skills on a Mac. In Terminal type:  bash  then a space, drag this file into the window, press Return.
cd "$(dirname "$0")" || exit 1
if [ ! -f skills/mgd/SKILL.md ]; then echo "Please unzip the whole download first."; exit 1; fi
OLD="$HOME/video-skills-old-$(date +%Y%m%d-%H%M%S)"
for D in .claude .agents; do mkdir -p "$HOME/$D/skills"; for S in mgd easy-saas-film html-to-ae-video logo-promo 3d-brand-film; do
  T="$HOME/$D/skills/$S"; CFG=""
  if [ -e "$T" ]; then mkdir -p "$OLD/$D"; [ -f "$T/config.local.json" ] && CFG="$(cat "$T/config.local.json")"; mv "$T" "$OLD/$D/$S"; fi
  cp -R "skills/$S" "$T" || { echo "Could not copy $S"; exit 1; }
  [ -n "$CFG" ] && printf '%s\n' "$CFG" > "$T/config.local.json"
done; done
echo "Installed for Claude Code (.claude/skills) and for the ChatGPT app and Codex (.agents/skills)."
[ -d "$OLD" ] && echo "Your older copy is kept in $OLD"
mkdir -p "$HOME/Library/Fonts" && cp skills/easy-saas-film/starter/fonts/*.ttf skills/easy-saas-film/starter-art/fonts/*.ttf "$HOME/Library/Fonts/" && echo "Fonts installed: DM Sans and Inter"
if command -v brew >/dev/null 2>&1; then
  for P in node python ffmpeg git; do X=$P; [ $P = python ] && X=python3; if command -v $X >/dev/null 2>&1; then echo "$P is already here"; else echo "Installing $P ..."; brew install $P; fi; done
else
  M=""; for X in node python3 ffmpeg git; do command -v $X >/dev/null 2>&1 || M="$M $X"; done
  [ -n "$M" ] && echo "Still missing:$M. Install Homebrew from https://brew.sh, then run this file again."
fi
ls -d "/Applications/Google Chrome.app" >/dev/null 2>&1 || echo "Google Chrome is missing: https://www.google.com/chrome/"
ls -d /Applications/Adobe\ After\ Effects\ */aerender >/dev/null 2>&1 || echo "Adobe After Effects was not found in Applications."
echo; echo "Done. Restart Claude or ChatGPT, open a NEW chat and say:  Set up mgd on this Mac"
