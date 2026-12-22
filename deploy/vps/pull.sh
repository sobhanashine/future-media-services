#!/usr/bin/env bash
set -euo pipefail
umask 077

state=/srv/fms/state
base=https://github.com/sobhanashine/future-media-services/releases/download/fms-vps-deploy
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT

download() {
  curl --fail --silent --show-error --location --proto '=https' --proto-redir '=https' \
    --connect-timeout 15 --max-time 240 --retry 2 --retry-delay 2 --output "$2" "$1"
}

download "$base/manifest.json" "$tmp/manifest.json"
fields=$(python3 - "$tmp/manifest.json" <<'PY'
import json
import re
import sys

with open(sys.argv[1]) as manifest:
    data = json.load(manifest)
revision, checksum = data['revision'], data['sha256']
if not re.fullmatch(r'[0-9a-f]{40}', revision) or not re.fullmatch(r'[0-9a-f]{64}', checksum):
    raise SystemExit('Invalid deployment manifest')
print(revision, checksum)
PY
)
read -r revision checksum <<< "$fields"

if [[ -f "$state/current/REVISION" && -f "$state/current/ARTIFACT_SHA256" ]] &&
    [[ $(<"$state/current/REVISION") == "$revision" && $(<"$state/current/ARTIFACT_SHA256") == "$checksum" ]] &&
    curl --fail --silent --max-time 5 --output /dev/null http://127.0.0.1:3000/; then
  exit 0
fi

failed="$state/failed-pull"
if [[ -f "$failed" && $(<"$failed") == "$fields" ]] &&
    (( $(date +%s) - $(stat -c %Y "$failed") < 600 )); then
  exit 0
fi

download "$base/fms-release.tar.gz" "$tmp/fms-release.tar.gz"
if env SSH_ORIGINAL_COMMAND="deploy $revision $checksum" /usr/local/sbin/fms-deploy < "$tmp/fms-release.tar.gz"; then
  rm -f -- "$failed"
else
  printf '%s\n' "$fields" > "$failed"
  exit 1
fi
