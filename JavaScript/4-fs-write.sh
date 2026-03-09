# Demo 4: Allow config read + log write. Fails on network/worker/child.
set -e
cd "$(dirname "$0")"
exec node --permission \
  --allow-fs-read=./config.json \
  --allow-fs-write=./log/app.log \
  app.js
