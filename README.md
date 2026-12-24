# Football match booking

A web application for finding organized football matches and reserving a place. Admins manage games, player accounts, and rosters. The app displays match prices, and players arrange payments outside the app.

The project uses Laravel, React, TypeScript, Vite, Tailwind CSS, and MySQL.

## Project status

The repository contains the Laravel application and React entry page in `backend/`.

## Run locally

From the project folder, run these PowerShell commands with PHP 8.2 or later, Composer, and Node.js 24 installed.

```powershell
cd backend
composer install
if (-not (Test-Path .env)) {
    Copy-Item .env.example .env
    php artisan key:generate
}
npm.cmd ci
npm.cmd run build
php artisan serve
```

Open `http://127.0.0.1:8000`. Local sessions use files, so the entry page runs before MySQL is configured. If you created `backend/.env` before this setting was added, set `SESSION_DRIVER=file` in that file and restart the server.

## Start MySQL locally

Start Docker Desktop. Set `DB_PASSWORD` in `backend/.env` to a unique local password. If you already have an older `.env`, copy the `DB_*` settings from `backend/.env.example` before setting the password. Run these commands from the repository root:

```powershell
docker compose --env-file backend/.env up -d mysql
docker compose --env-file backend/.env ps
```

MySQL listens on `127.0.0.1:3307` by default. Docker stores the database files in a named volume so the data survives container restarts.

Once MySQL is ready, apply the database migrations:

```powershell
cd backend
php artisan migrate --database=mysql
```

## Checks

```powershell
npm.cmd run typecheck
php artisan test
```
