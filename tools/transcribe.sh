#!/usr/bin/env bash
set -euo pipefail
if [[ $# -lt 3 || $# -gt 4 ]]; then
  echo "Usage: tools/transcribe.sh NARRATION MULTILINGUAL_MODEL CUES_JSON [LANGUAGE: auto|hi|en]" >&2
  exit 2
fi
[[ -f "$1" && -f "$2" ]] || { echo "Provide an existing narration file and Whisper model." >&2; exit 2; }
root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
temp="$(mktemp -d)"
trap 'rm -rf "$temp"' EXIT
ffmpeg -v error -nostdin -i "$1" -ar 16000 -ac 1 -c:a pcm_s16le "$temp/narration.wav"
"${WHISPER_CLI:-whisper-cli}" -m "$2" -f "$temp/narration.wav" -l "${4:-auto}" -osrt -of "$temp/cues"
node "$root/tools/transcript.mjs" "$temp/cues.srt" "$3"
