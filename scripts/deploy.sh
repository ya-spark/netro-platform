#!/usr/bin/env bash
# Build NetroBot and Netro Gateway here, upload the built files, and run them in Docker on the VPS.
#   scripts/deploy.sh [<ssh-alias>] [netrobot|gateway|browser|printer ...]     without a name, all
# The browser runs the JavaScript of websites for custom tools, and the printer makes
# PDFs of artefacts. They need no build here.
# Target: the alias argument, else VPS_HOST. SSH user and key come from ~/.ssh/config, or from
# VPS_USER and VPS_SSH_KEY_PATH. DRY_RUN=1 builds only. NETRO_DEPLOY_PATH changes the VPS folder.
# Needs Linux on x86_64 (or WSL) with Node.js 24 and the submodules netrobot and netro-gateway.
# The VPS needs Docker with Compose. Its data/ folder is kept between deploys,
# and is copied to backups/ before each one. The newest five copies of each app stay.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEPLOY_PATH="${NETRO_DEPLOY_PATH:-/home/track/pro/netro}"

apps=(); host="${VPS_HOST:-}"
for arg in "$@"; do
  case "$arg" in
    netrobot | gateway | browser | printer) apps+=("$arg") ;;
    -*) sed -n 2,10p "$0"; exit 1 ;;
    *) host="$arg" ;;
  esac
done
[ "${#apps[@]}" -gt 0 ] || apps=(browser printer netrobot gateway)
[ -n "$host" ] || [ -n "${DRY_RUN:-}" ] || { echo "No target. Usage: scripts/deploy.sh <ssh-alias> [netrobot|gateway|browser|printer]"; exit 1; }
[ "$(uname -sm)" = "Linux x86_64" ] || { echo "Build on Linux x86_64 (or WSL): the program carries its own Node.js."; exit 1; }
[ "$(node -p 'process.versions.node.split(".")[0]')" -ge 24 ] || { echo "Node.js 24 or newer is needed."; exit 1; }

opts=(-o BatchMode=yes -o ConnectTimeout=15)
if [ -n "${VPS_SSH_KEY_PATH:-}" ]; then opts+=(-i "$VPS_SSH_KEY_PATH"); fi
target="${VPS_USER:+$VPS_USER@}$host"

if [ -z "${DRY_RUN:-}" ]; then
  ssh "${opts[@]}" "$target" 'docker compose version >/dev/null && docker info >/dev/null && [ "$(uname -m)" = x86_64 ]' ||
    { echo "Cannot reach $target, or it has no Docker for this user, or it is not x86_64."; exit 1; }
fi

stage="$(mktemp -d)"
trap 'rm -rf "$stage" "$stage.tgz"' EXIT
cp "$ROOT/deploy/compose.yml" "$stage/"

for app in "${apps[@]}"; do
  if [ "$app" = browser ] || [ "$app" = printer ]; then
    mkdir -p "$stage/$app"
    cp "$ROOT/deploy/$app/Dockerfile" "$ROOT/deploy/$app/server.py" "$stage/$app/"
    continue
  fi
  src="$ROOT/netrobot"; [ "$app" = gateway ] && src="$ROOT/netro-gateway"
  [ -f "$src/package.json" ] || { echo "$src is empty. Run: git submodule update --init netrobot netro-gateway"; exit 1; }
  echo "==> Building $app ($(git -C "$src" log -1 --format='%h %s'))"
  mkdir -p "$stage/$app/app"
  cp "$ROOT/deploy/$app.Dockerfile" "$stage/$app/Dockerfile"
  (cd "$src" && npm ci --no-audit --no-fund && npm run build)
  if [ "$app" = netrobot ]; then
    (cd "$src" && node scripts/package.mjs)
    cp -a "$src/dist/netrobot/." "$stage/$app/app/"
  else
    cp -a "$src/package.json" "$src/package-lock.json" "$src/vendor" "$src/dist" "$stage/$app/app/"
    cp "$ROOT/deploy/gateway-start.mjs" "$stage/$app/"
  fi
done

if [ -n "${DRY_RUN:-}" ]; then echo "DRY_RUN: built ${apps[*]}; nothing uploaded."; exit 0; fi

# Readable for the container's user, also when the umask here is strict.
chmod -R a+rX "$stage"
tar -C "$stage" -czf "$stage.tgz" .
remote_tmp="$(ssh "${opts[@]}" "$target" 'mktemp /tmp/netro.XXXXXX')"
echo "==> Uploading to $target"
scp "${opts[@]}" -q "$stage.tgz" "$target:$remote_tmp"

ssh "${opts[@]}" "$target" bash -s -- "$DEPLOY_PATH" "$remote_tmp" "${apps[@]}" <<'REMOTE'
set -euo pipefail
deploy="$1"; archive="$2"; shift 2
mkdir -p "$deploy/data/netrobot" "$deploy/data/gateway"
chmod 700 "$deploy/data"
cd "$deploy"
rm -rf .build && mkdir .build
tar -xzf "$archive" -C .build && rm -f "$archive"
cp .build/compose.yml .
printf 'PUID=%s\nPGID=%s\n' "$(id -u)" "$(id -g)" > .env

failed=0
for app in "$@"; do
  image="netro-$app"
  echo "==> $app: building the image"
  docker build -q -t "$image:new" ".build/$app"
  if [ -n "$(ls -A "data/$app" 2>/dev/null)" ]; then
    # Stopped first, so that its database is whole. A new version may change what is saved.
    backup="backups/$app-$(date -u +%Y%m%d%H%M%S).tgz"
    mkdir -p backups && chmod 700 backups
    docker compose stop "$app"
    if ! tar -C data -czf "$backup" "$app"; then
      rm -f "$backup"
      docker compose start "$app" || true
      echo "==> $app: its data could not be backed up, so nothing was changed"
      exit 1
    fi
    echo "==> $app: data saved in $deploy/$backup ($(du -h "$backup" | cut -f1))"
    ls -1 "backups/$app-"*.tgz | sort -r | tail -n +6 | xargs -r rm -f
  fi
  had=0
  if docker image inspect "$image:latest" >/dev/null 2>&1; then docker tag "$image:latest" "$image:previous"; had=1; fi
  docker tag "$image:new" "$image:latest"
  if docker compose up -d --wait --wait-timeout 90 "$app"; then
    echo "==> $app: healthy"
    docker rmi "$image:previous" "$image:new" >/dev/null 2>&1 || true
  else
    failed=1
    docker compose logs --tail 40 "$app" || true
    if [ "$had" = 1 ]; then
      echo "==> $app: starting the version before"
      docker tag "$image:previous" "$image:latest"
      docker compose up -d --wait --wait-timeout 90 "$app" || true
    else
      docker compose stop "$app" || true
    fi
  fi
done
rm -rf .build
docker image prune -f >/dev/null
exit "$failed"
REMOTE
echo "Deployed: ${apps[*]}"
