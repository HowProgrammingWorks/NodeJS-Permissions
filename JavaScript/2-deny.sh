# Demo 2: Enable --permission (deny by default). Fails with ERR_ACCESS_DENIED
# because app.js reads config, writes log, uses net/worker/child.
set -e
cd "$(dirname "$0")"
exec node --permission app.js
