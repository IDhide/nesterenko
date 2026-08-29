#!/usr/bin/env bash
# Установка сайта на свежий Ubuntu 24.04 (Beget VPS).
# Запуск от root: bash deploy/setup.sh
set -euo pipefail

APP_DIR=/var/www/nesterenko
DOMAIN=""

# --- Проверки ----------------------------------------------------------------
if [[ $EUID -ne 0 ]]; then
  echo "Запустите от root: sudo bash deploy/setup.sh" >&2
  exit 1
fi
if [[ ! -d "$APP_DIR/backend" || ! -f "$APP_DIR/package.json" ]]; then
  echo "Репозиторий должен лежать в $APP_DIR (см. deploy/README.md, шаг 2)" >&2
  exit 1
fi
if [[ ! -f "$APP_DIR/backend/.env" ]]; then
  echo "Создайте $APP_DIR/backend/.env из deploy/.env.example и заполните его" >&2
  exit 1
fi

set -a
# shellcheck disable=SC1091
source "$APP_DIR/backend/.env"
set +a
DOMAIN="${DOMAIN:?Укажите DOMAIN в backend/.env}"

echo "==> Домен: $DOMAIN"

# --- Системные пакеты ----------------------------------------------------------
echo "==> Устанавливаю системные пакеты"
apt-get update -qq
apt-get install -y -qq nginx python3-venv python3-dev certbot python3-certbot-nginx ufw rsync curl

if ! command -v node >/dev/null || [[ "$(node -v | cut -d. -f1 | tr -d v)" -lt 20 ]]; then
  echo "==> Устанавливаю Node.js 22 (NodeSource)"
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y -qq nodejs
fi
node -v

# --- Бэкенд --------------------------------------------------------------------
echo "==> Настраиваю бэкенд"
cd "$APP_DIR/backend"
[[ -d .venv ]] || python3 -m venv .venv
.venv/bin/pip install -q --upgrade pip
.venv/bin/pip install -q -r requirements.txt
.venv/bin/python manage.py migrate --noinput
.venv/bin/python manage.py migrate --noinput --database=requests
.venv/bin/python manage.py collectstatic --noinput

# Права: www-data должна писать в базы и media, читать .env
chown -R www-data:www-data "$APP_DIR/backend"
chmod 600 "$APP_DIR/backend/.env"

# --- Фронтенд ------------------------------------------------------------------
echo "==> Собираю фронтенд"
cd "$APP_DIR"
export DOMAIN NEXT_PUBLIC_API_URL NEXT_PUBLIC_YM_ID
npm ci --no-audit --no-fund
npm run build
chown -R www-data:www-data "$APP_DIR/.next" "$APP_DIR/node_modules"

# --- Systemd -------------------------------------------------------------------
echo "==> Настраиваю systemd"
cp "$APP_DIR/deploy/gunicorn.service" /etc/systemd/system/
cp "$APP_DIR/deploy/next.service" /etc/systemd/system/
systemctl daemon-reload
systemctl enable --now gunicorn next

# --- Nginx ---------------------------------------------------------------------
echo "==> Настраиваю nginx"
sed "s/DOMAIN/$DOMAIN/g" "$APP_DIR/deploy/nginx.conf" > "/etc/nginx/sites-available/nesterenko"
ln -sf /etc/nginx/sites-available/nesterenko /etc/nginx/sites-enabled/nesterenko
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

# --- Firewall ------------------------------------------------------------------
ufw allow 'Nginx Full' >/dev/null
ufw allow OpenSSH >/dev/null
ufw --force enable >/dev/null

# --- SSL -----------------------------------------------------------------------
echo "==> Выпускаю SSL-сертификат (certbot)"
certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --non-interactive --agree-tos \
  --register-unsafely-without-email --redirect || \
  echo "!! certbot не смог выпустить сертификат — проверьте DNS (A-запись) и повторите: certbot --nginx -d $DOMAIN"

# --- Бэкапы --------------------------------------------------------------------
echo "==> Настраиваю ежедневный бэкап баз и media"
cp "$APP_DIR/deploy/backup.sh" /usr/local/bin/nesterenko-backup
chmod +x /usr/local/bin/nesterenko-backup
( crontab -l 2>/dev/null | grep -v nesterenko-backup; \
  echo "17 3 * * * /usr/local/bin/nesterenko-backup" ) | crontab -

echo ""
echo "Готово! Проверьте:"
echo "  systemctl status gunicorn next nginx --no-pager"
echo "  https://$DOMAIN  и  https://$DOMAIN/admin/"
echo "Создайте суперюзера админки (если не переносили базы):"
echo "  cd $APP_DIR/backend && .venv/bin/python manage.py createsuperuser"
