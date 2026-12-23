#!/bin/bash
# render.sh PARTS: full render in parallel parts with aerender (no window), from a copy, so the open After Effects is not disturbed
cd "$(dirname "$0")"; S="/tmp/saas-film-ae"; R="/c/Program Files/Adobe/Adobe After Effects 2026/Support Files/aerender.exe"; N=1414; P=${1:-4}; cp FydBlock.aep "$S/render.aep"; rm -rf render; mkdir -p render; s0=$(date +%s)
for((i=0;i<P;i++)); do a=$((N*i/P)); b=$((N*(i+1)/P-1)); ( for try in 1 2 3; do "$R" -project "$(cygpath -w "$S/render.aep")" -comp "FYDBLOCK - MASTER" -OMtemplate "Lossless" -s $a -e $b -output "$(cygpath -w "$PWD/render/p$i.avi")" > render/p$i.log 2>&1; grep -q 'Finished composition' render/p$i.log && break; sleep 2; done ) & done; wait
for((i=0;i<P;i++)); do echo "file 'p$i.avi'"; done > render/list.txt; grep -ihE "error|warning" render/p*.log | grep -v GPU | sort | uniq -c | head; echo "rendered in $(( $(date +%s)-s0 )) s"; ls -la render/*.avi
