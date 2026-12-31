#!/usr/bin/env bash
# Build NetroBot and Netro Gateway here, upload the built files, and run them in Docker on the VPS.
#   scripts/deploy.sh [<ssh-alias>] [netrobot|gateway ...]     without a name, both
# Target: the alias argument, else VPS_HOST. SSH user and key come from ~/.ssh/config, or from
# VPS_USER and VPS_SSH_KEY_PATH. DRY_RUN=1 builds only. NETRO_DEPLOY_PATH changes the VPS folder.
# NETRO_PASSWORD is the password of the user netro in both, until it is changed there. Without it,
# the one from the deploy before stays.
# Needs Linux on x86_64 (or WSL) with Node.js 24 and the submodules netrobot and netro-gateway.
# The VPS needs Docker with Compose. Its data/ folder is kept between deploys.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DEPLOY_PATH="${NETRO_DEPLOY_PATH:-/home/track/pro/netro}"

apps=(); host="${VPS_HOST:-}"
for arg in "$@"; do
  case "$arg" in
    netrobot | gateway) apps+=("$arg") ;;
    -*) sed -n 2,9p "$0"; exit 1 ;;
    *) host="$arg" ;;
  esac
done
[ "${#apps[@]}" -gt 0 ] || apps=(netrobot gateway)
[ -n "$host" ] || [ -n "${DRY_RUN:-}" ] || { echo "No target. Usage: scripts/deploy.sh <ssh-alias> [netrobot|gateway]"; exit 1; }
[ "$(uname -sm)" = "Linux x86_64" ] || { echo "Build on Linux x86_64 (or WSL): the program carries its own Node.js."; exit 1; }
[ "$(node -p 'process.versions.node.split(".")[0]')" -ge 24 ] || { echo "Node.js 24 or newer is needed."; exit 1; }

password="${NETRO_PASSWORD:-}"
if [ -n "$password" ]; then
  [ "${#password}" -ge 8 ] || { echo "NETRO_PASSWORD needs at least 8 characters."; exit 1; }
  # It goes into a file where these would end or change it.
  case "$password" in *"'"* | *\\* | *$'\n'*) echo "NETRO_PASSWORD cannot have ' or \\ or a new line in it."; exit 1 ;; esac
fi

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
# In a file, because others on the VPS can see what a command is given.
(umask 077; printf '%s' "$password" >"$stage/password")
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
# The password line is kept as it is when there is no new one.
line="$(grep '^NETRO_PASSWORD=' .env 2>/dev/null || true)"
if [ -s .build/password ]; then line="NETRO_PASSWORD='$(cat .build/password)'"; fi
rm -f .build/password .env
(umask 077; printf 'PUID=%s\nPGID=%s\n%s\n' "$(id -u)" "$(id -g)" "$line" > .env)

failed=0
for app in "$@"; do
  image="netro-$app"
  echo "==> $app: building the image"
  docker build -q -t "$image:new" ".build/$app"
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
