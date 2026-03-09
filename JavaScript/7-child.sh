# Demo 7: Full allow-list: config + log + net + worker + child process.
set -e
cd "$(dirname "$0")"
exec node --permission \
  --allow-fs-read=./config.json \
  --allow-fs-read=./worker.js \
  --allow-fs-write=./log/app.log \
  --allow-net \
  --allow-worker \
  --allow-child-process \
  app.js
