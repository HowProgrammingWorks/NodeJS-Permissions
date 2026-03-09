# Demo 3: Allow only config read. Fails when writing log or using net/worker/child.
set -e
cd "$(dirname "$0")"
exec node --permission --allow-fs-read=./config.json app.js
