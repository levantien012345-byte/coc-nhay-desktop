#!/bin/bash
# usage: qa-run.sh <outprefix> <command...>   (runs under Xvfb, grabs real X11 frames with ffmpeg every second)
OUT=$1; shift
Xvfb :77 -screen 0 800x1000x24 >/dev/null 2>&1 & XP=$!
sleep 1
export DISPLAY=:77
mkdir -p /tmp/qaframes && rm -f /tmp/qaframes/*
ffmpeg -loglevel error -f x11grab -video_size 800x1000 -framerate 1 -i :77 -vf "crop=560:960:0:0" /tmp/qaframes/f%02d.png &
FP=$!
COC_SHOT=$OUT "$@" >/dev/null 2>&1
sleep 1; kill -INT $FP 2>/dev/null; sleep 1; kill $XP 2>/dev/null
ls /tmp/qaframes | wc -l
