@echo off
setlocal
set REPO=Tugas-Web-Pemograman-OtoPartID-Week7

echo === Cek GitHub CLI ===
where gh >nul 2>nul
if errorlevel 1 (
  echo GitHub CLI belum terpasang.
  echo Install dulu dengan: winget install --id GitHub.cli
  echo Setelah selesai, tutup CMD ini, buka lagi, lalu jalankan file ini ulang.
  pause
  exit /b 1
)

gh auth status >nul 2>nul
if errorlevel 1 (
  echo Belum login GitHub. Ikuti langkah login berikut:
  gh auth login
)

git config user.email >nul 2>nul
if errorlevel 1 (
  echo Identitas git belum diatur. Jalankan dua perintah ini lalu ulangi:
  echo   git config --global user.name "Muhammad Fauzan Bahri"
  echo   git config --global user.email "EMAIL_AKUN_GITHUB_KAMU"
  pause
  exit /b 1
)

echo === Commit 1: setup project ===
git init
git checkout -b main
git add package.json vite.config.js index.html public .gitignore src/main.jsx src/index.css
git commit -m "Setup project React Vite OtoPartID"

echo === Commit 2: fitur aplikasi ===
git add .
git commit -m "Tambah component, state, form input, dan konsumsi API toko rekanan"

echo === Buat repository dan push ===
gh repo create %REPO% --public --source=. --remote=origin --push

echo.
echo Selesai. Repo: https://github.com/mfauzanbahri/%REPO%
pause
