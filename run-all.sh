#!/usr/bin/env sh
set -e

printf "Starting backend and frontend together...\n"

(
  cd backend
  npm run dev
) &

(
  cd frontend
  npm run dev
) &

wait
