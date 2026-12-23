#!/bin/bash
# run.sh: sends the build to the open After Effects and leaves it open
cd "$(dirname "$0")"; S="/tmp/saas-film-ae"; mkdir -p "$S"; cp *.jsx timing.js "$S/"; T0=$(stat -c %Y FydBlock.aep 2>/dev/null || echo 0)
cmd //c start "" "C:\\Program Files\\Adobe\\Adobe After Effects 2026\\Support Files\\AfterFX.exe" -r "$(cygpath -w "$S/build.jsx")"
for i in $(seq 1 ${1:-52}); do sleep 2; T=$(stat -c %Y FydBlock.aep 2>/dev/null || echo 0); if [ "$T" -gt "$T0" ]; then sleep 1; cp FydBlock.aep "$S/FydBlock.aep"; echo "$((i*2))s"; tr -d '\000' < FydBlock.aep | grep -aoE "LOGSTART.{0,4000}LOGEND" | head -1; exit 0; fi; done; echo "not saved yet"
