# Demo 6: Add worker. Entrypoint and worker.js need read; still no child process.
set -e
cd "$(dirname "$0")"
exec node --permission \
  --allow-fs-read=./config.json \
  --allow-fs-read=./worker.js \
  --allow-fs-write=./log/app.log \
  --allow-net \
  --allow-worker \
  app.js
