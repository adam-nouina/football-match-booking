# Football match booking

A web application for finding organized football matches and reserving a place. Admins manage games, player accounts, and rosters. The app displays match prices, and players arrange payments outside the app.

The project uses Laravel, React, TypeScript, and Vite.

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
$env:SESSION_DRIVER = 'file'
php artisan serve
```

Open `http://127.0.0.1:8000`. The file session driver lets you run the entry page before configuring MySQL.

## Checks

```powershell
npm.cmd run typecheck
php artisan test
```
