# Деплой на Beget VPS

Пошаговая инструкция по размещению сайта (Next.js + Django) на Beget VPS.
Время: ~30–40 минут.

## 0. Что понадобится

- VPS в панели Beget: **2 CPU / 4 GB** (33 ₽/день), ОС **Ubuntu 24.04**.
  Минимум 2 CPU / 2 GB — но тогда шаг сборки фронта лучше делать локально.
- IP сервера и root-пароль (придут после создания VPS).
- Домен: **A-запись** домена и `www.` на IP сервера (в панели Beget → DNS).
  Пока DNS не обновится, SSL на шаге 4 не выпустится — скрипт подскажет.

## 1. Подключение и загрузка кода

```bash
ssh root@<IP_СЕРВЕРА>

# Код в /var/www/nesterenko — одним из способов:
# а) git (если репозиторий доступен по сети):
git clone <URL_РЕПОЗИТОРИЯ> /var/www/nesterenko

# б) или с локальной машины:
rsync -avz --exclude node_modules --exclude .next --exclude .venv \
  ./ root@<IP_СЕРВЕРА>:/var/www/nesterenko/
```

## 2. Перенос данных (проекты, заявки, отзывы, статьи)

С локальной машины, до настройки:

```bash
rsync -avz backend/db.sqlite3 backend/requests.sqlite3 backend/media/ \
  root@<IP_СЕРВЕРА>:/var/www/nesterenko/backend/
```

## 3. Переменные окружения

```bash
cp /var/www/nesterenko/deploy/.env.example /var/www/nesterenko/backend/.env
nano /var/www/nesterenko/backend/.env
```

Заполнить: `DOMAIN`, `DJANGO_SECRET_KEY`
(`python3 -c "import secrets; print(secrets.token_urlsafe(50))"`),
при желании — `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `NEXT_PUBLIC_YM_ID`.

## 4. Установка

```bash
cd /var/www/nesterenko
bash deploy/setup.sh
```

Скрипт сам ставит пакеты, собирает бэкенд и фронт, настраивает systemd,
nginx, firewall, выпускает SSL и включает ежедневный бэкап.

## 5. Проверка

```bash
systemctl status gunicorn next nginx --no-pager
curl -I https://<домен>
curl https://<домен>/api/projects/
```

- Сайт: `https://<домен>`
- Админка: `https://<домен>/admin/`
- Если базы НЕ переносили: `cd backend && .venv/bin/python manage.py createsuperuser`

## После запуска

- Смените пароль суперюзера. Включите 2FA: `ADMIN_2FA_REQUIRED=1` в
  `backend/.env`, `systemctl restart gunicorn`, затем в админке заведите
  TOTP-устройство (раздел «TOTP devices») и отсканируйте QR.
- Яндекс.Вебмастер и Search Console: отправьте
  `https://<домен>/sitemap.xml`.
- Бэкапы: ежедневно в `/var/backups/nesterenko` (14 копий) + бесплатные
  бэкапы VPS в панели Beget.

## Обновление сайта

```bash
cd /var/www/nesterenko
git pull          # или rsync заново
backend/.venv/bin/pip install -q -r backend/requirements.txt
backend/.venv/bin/python manage.py migrate --noinput
backend/.venv/bin/python manage.py collectstatic --noinput
npm ci --no-audit --no-fund && npm run build
systemctl restart gunicorn next
```

## Если что-то не работает

- `journalctl -u gunicorn -n 100 --no-pager` — логи бэкенда
- `journalctl -u next -n 100 --no-pager` — логи фронта
- `nginx -t && systemctl reload nginx` — после правок nginx
- SSL не выпустился: проверьте DNS и повторите
  `certbot --nginx -d <домен> -d www.<домен>`
