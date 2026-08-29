#!/usr/bin/env bash
# Ежедневный бэкап SQLite-баз и загруженных изображений.
# Хранит 14 последних копий в /var/backups/nesterenko.
set -euo pipefail

SRC=/var/www/nesterenko/backend
DST=/var/backups/nesterenko
STAMP=$(date +%Y%m%d-%H%M%S)

mkdir -p "$DST"
tar -czf "$DST/backup-$STAMP.tar.gz" \
  -C "$SRC" db.sqlite3 requests.sqlite3 media

# Храним только 14 последних копий
ls -1t "$DST"/backup-*.tar.gz | tail -n +15 | xargs -r rm -f
