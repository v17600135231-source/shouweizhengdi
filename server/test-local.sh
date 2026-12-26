#!/bin/sh
set -eu
cd "$(dirname "$0")"
export LOCAL_TEST_PASSWORD="$(node -p "require('node:crypto').randomUUID()")"
tmp=$(mktemp -d)
id=''
cleanup(){
 if [ -n "$id" ]; then docker rm -fv "$id" >/dev/null; fi
 rm -f "$tmp/local.key" "$tmp/local.crt"
 rmdir "$tmp"
}
trap cleanup EXIT
# The isolated database uses its own disposable localhost certificate.
openssl req -x509 -newkey rsa:2048 -nodes -days 1 -subj '/CN=localhost' \
 -addext 'subjectAltName=DNS:localhost' -keyout "$tmp/local.key" -out "$tmp/local.crt" 2>/dev/null
export LOCAL_TEST_CA="$(cat "$tmp/local.crt")"
id=$(docker create -p 127.0.0.1::3306 -e MYSQL_RANDOM_ROOT_PASSWORD=yes -e MYSQL_DATABASE=game_test \
 -e MYSQL_USER=tester -e MYSQL_PASSWORD="$LOCAL_TEST_PASSWORD" mysql:8.0 \
 --ssl-cert=/tmp/local.crt --ssl-key=/tmp/local.key --require-secure-transport=ON)
# The temporary directory is private. Give the container's mysql user read access.
chmod 644 "$tmp/local.key"
docker cp "$tmp/local.key" "$id:/tmp/local.key"
docker cp "$tmp/local.crt" "$id:/tmp/local.crt"
docker start "$id" >/dev/null
export LOCAL_TEST_PORT="$(docker port "$id" 3306/tcp | cut -d: -f2)"
for i in $(seq 1 60); do
 if docker exec "$id" mysqladmin -h127.0.0.1 ping --silent >/dev/null; then break; fi
 sleep 1
done
NODE_OPTIONS=--dns-result-order=ipv4first npm test
