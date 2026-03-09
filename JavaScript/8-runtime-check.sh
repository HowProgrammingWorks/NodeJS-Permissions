# Demo 8: Runtime permission checks. Without --permission all true;
# with --permission --allow-fs-read=./config.json only fs.read(config) true.
set -e
cd "$(dirname "$0")"
exec node --permission --allow-fs-read=./config.json 8-runtime-check.js
