# Demo 5: Add network. Still no worker/child.
set -e
cd "$(dirname "$0")"
exec node --permission \
  --allow-fs-read=./config.json \
  --allow-fs-write=./log/app.log \
  --allow-net \
  app.js
