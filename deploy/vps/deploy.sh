#!/usr/bin/env bash
set -euo pipefail
umask 022

command=${SSH_ORIGINAL_COMMAND:-}
if [[ ! "$command" =~ ^deploy\ ([0-9a-f]{40})\ ([0-9a-f]{64})$ ]]; then
  echo "Expected deploy <commit> <sha256>" >&2
  exit 2
fi
revision=${BASH_REMATCH[1]}
checksum=${BASH_REMATCH[2]}
releases=/srv/fms/releases
state=/srv/fms/state
current="$state/current"
node=/opt/fms-node/bin/node

exec 9>"$state/deploy.lock"
flock -w 120 9
incoming=$(mktemp -d "$releases/.incoming.XXXXXX")
candidate_pid=""
cleanup() {
  if [[ -n "$candidate_pid" ]]; then
    kill "$candidate_pid" 2>/dev/null || true
    wait "$candidate_pid" 2>/dev/null || true
  fi
  rm -rf -- "$incoming"
}
trap cleanup EXIT

archive="$incoming/release.tar.gz"
cat > "$archive"
printf '%s  %s\n' "$checksum" "$archive" | sha256sum -c -

health() {
  local port=$1
  local path status
  for path in / /en /it /sitemap.xml /robots.txt /llms.txt; do
    status=$(curl --silent --show-error --max-time 10 --output /dev/null --write-out '%{http_code}' \
      --header 'Host: futuremservices.ir' --header 'X-Forwarded-Proto: https' \
      "http://127.0.0.1:$port$path") || return 1
    [[ "$status" == 200 ]] || return 1
  done
}

wait_for_health() {
  local port=$1
  for _ in {1..30}; do
    if curl --fail --silent --max-time 2 --output /dev/null "http://127.0.0.1:$port/"; then
      health "$port" && return 0
    fi
    sleep 1
  done
  return 1
}

if [[ -f "$current/REVISION" && -f "$current/ARTIFACT_SHA256" ]] &&
    [[ $(<"$current/REVISION") == "$revision" && $(<"$current/ARTIFACT_SHA256") == "$checksum" ]] && health 3000; then
  echo "Revision $revision is already healthy."
  exit 0
fi

stage="$incoming/app"
mkdir "$stage"
tar --extract --gzip --file "$archive" --directory "$stage" --no-same-owner --no-same-permissions
test "$(<"$stage/REVISION")" = "$revision"
test -f "$stage/server.js"
test -d "$stage/.next/static"
test -f "$stage/public/llms.txt"
printf '%s\n' "$checksum" > "$stage/ARTIFACT_SHA256"

(
  cd "$stage"
  exec env NODE_ENV=production HOSTNAME=127.0.0.1 PORT=3101 NEXT_TELEMETRY_DISABLED=1 "$node" server.js
) > "$incoming/preflight.log" 2>&1 &
candidate_pid=$!
if ! wait_for_health 3101; then
  tail -n 50 "$incoming/preflight.log" >&2
  echo "Candidate failed its health checks." >&2
  exit 1
fi
kill "$candidate_pid"
wait "$candidate_pid" || true
candidate_pid=""

rm -rf -- "$stage/.next/cache"
ln -s /var/cache/fms "$stage/.next/cache"
release="$releases/$revision-$(date -u +%Y%m%d%H%M%S)-$$"
mv "$stage" "$release"
previous=$(readlink -f "$current" || true)

activate() {
  ln -s "$1" "$state/current.$$"
  mv -Tf "$state/current.$$" "$current"
}

activate "$release"
if ! sudo -n /usr/bin/systemctl restart fms.service || ! wait_for_health 3000; then
  echo "Production health check failed for $revision." >&2
  if [[ -n "$previous" && -d "$previous" ]]; then
    activate "$previous"
    sudo -n /usr/bin/systemctl restart fms.service
    wait_for_health 3000
  else
    sudo -n /usr/bin/systemctl stop fms.service
    rm -f -- "$current"
  fi
  exit 1
fi

echo "Serving revision $revision on the production listener."

# Keep the five most recent releases, including any previous healthy target.
while IFS= read -r old; do
  if [[ "$old" != "$release" && "$old" != "$previous" ]]; then
    rm -rf -- "$old"
  fi
done < <(find "$releases" -mindepth 1 -maxdepth 1 -type d -name '[0-9a-f]*-[0-9]*-[0-9]*' \
    -printf '%T@ %p\n' | sort -nr | tail -n +6 | cut -d ' ' -f 2-)
