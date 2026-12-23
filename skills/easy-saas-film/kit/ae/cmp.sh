#!/bin/bash
# cmp.sh "frames" out.jpg : render chosen frames from After Effects (in 4 parallel parts) and put them beside the HTML film (left HTML, right AE)
cd "$(dirname "$0")"; S="/tmp/saas-film-ae"; R="/c/Program Files/Adobe/Adobe After Effects 2026/Support Files/aerender.exe"; rm -rf "$S/cmp"; mkdir -p "$S/cmp"; A=($1)
part(){ for((i=$1;i<${#A[@]};i+=4)); do n=${A[$i]}; for try in 1 2 3; do "$R" -project "$(cygpath -w "$S/FydBlock.aep")" -comp "FYDBLOCK - MASTER" -OMtemplate "Lossless" -s $n -e $n -output "$(cygpath -w "$S/cmp/$n.avi")" > "$S/cmp/$n.log" 2>&1; [ -s "$S/cmp/$n.avi" ] && break; sleep 1; done; ffmpeg -v error -y -i "$S/cmp/$n.avi" -frames:v 1 "$S/cmp/$n.png" || tail -3 "$S/cmp/$n.log"; done; }
part 0 & part 1 & part 2 & part 3 & wait
I=(); F=""; k=0; for n in "${A[@]}"; do I+=(-i "../f/$(printf %05d $n).jpg" -i "$S/cmp/$n.png"); F+="[$((2*k)):v]scale=760:-1[a$k];[$((2*k+1)):v]scale=760:-1,format=yuvj420p[b$k];[a$k][b$k]hstack[r$k];"; k=$((k+1)); done
for((i=0;i<k;i++)); do F+="[r$i]"; done; ffmpeg -v error -y "${I[@]}" -filter_complex "${F}vstack=inputs=$k" "$2"
