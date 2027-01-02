#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT_DIR"

MODE="${1:-dev}"
FRONTEND_PORT=8080
BACKEND_PORT=5050

case "$MODE" in
  dev|development)
    APP_ENV_VALUE="development"
    VITE_MODE="development"
    ;;
  staging)
    APP_ENV_VALUE="staging"
    VITE_MODE="staging"
    ;;
  *)
    echo "❌ Unknown mode: '$MODE'. Use './dev.sh' (dev) or './dev.sh staging'."
    exit 1
    ;;
esac

kill_port() {
  local port="$1"
  local pids
  pids="$(lsof -ti :"$port" 2>/dev/null || true)"
  if [[ -n "$pids" ]]; then
    echo "⚠️  Port $port is in use (PIDs: $pids). Terminating..."
    echo "$pids" | xargs kill -TERM 2>/dev/null || true
    sleep 0.6
    local remaining
    remaining="$(lsof -ti :"$port" 2>/dev/null || true)"
    if [[ -n "$remaining" ]]; then
      echo "$remaining" | xargs kill -KILL 2>/dev/null || true
      sleep 0.3
    fi
    echo "✅ Port $port cleared."
  fi
}

if ! command -v node >/dev/null 2>&1 || ! command -v npm >/dev/null 2>&1; then
  echo "❌ Node.js and npm are required. Please install Node.js first."
  exit 1
fi

if [[ ! -d "$ROOT_DIR/node_modules" ]]; then
  echo "📦 node_modules not found. Installing dependencies..."
  npm install
fi

echo "🧹 Checking ports $FRONTEND_PORT and $BACKEND_PORT..."
kill_port "$FRONTEND_PORT"
kill_port "$BACKEND_PORT"

BACKEND_PID=""
FRONTEND_PID=""

cleanup() {
  echo ""
  echo "🛑 Shutting down Techneyo localhost servers..."
  if [[ -n "$FRONTEND_PID" ]] && kill -0 "$FRONTEND_PID" 2>/dev/null; then
    kill -TERM "$FRONTEND_PID" 2>/dev/null || true
  fi
  if [[ -n "$BACKEND_PID" ]] && kill -0 "$BACKEND_PID" 2>/dev/null; then
    kill -TERM "$BACKEND_PID" 2>/dev/null || true
  fi
  wait 2>/dev/null || true
  echo "✅ Stopped cleanly."
}

trap cleanup INT TERM EXIT

echo "🚀 Starting Express backend (port $BACKEND_PORT, APP_ENV=$APP_ENV_VALUE)..."
APP_ENV="$APP_ENV_VALUE" node "$ROOT_DIR/server/index.js" &
BACKEND_PID=$!

echo "⚡ Starting Vite frontend (port $FRONTEND_PORT, mode=$VITE_MODE)..."
npx vite --mode "$VITE_MODE" --port "$FRONTEND_PORT" &
FRONTEND_PID=$!

echo ""
echo "=================================================="
echo "  Techneyo Localhost Running ($MODE mode)"
echo "  Frontend: http://localhost:$FRONTEND_PORT"
echo "  Backend:  http://localhost:$BACKEND_PORT"
echo "  Press Ctrl+C to stop both servers."
echo "=================================================="
echo ""

wait "$BACKEND_PID" "$FRONTEND_PID"
