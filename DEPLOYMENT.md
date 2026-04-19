# Realtime Deployment Guide

This dashboard supports two modes:

- Local mode: works only per browser (no team sync)
- Realtime mode: shared live updates for all users

## 1) Create Firebase project

1. Open Firebase Console.
2. Create a project.
3. Enable Realtime Database.
4. Start in test mode (or configure proper rules for production).
5. In Project Settings, create a Web App and copy config values.

## 2) Update config file

Open firebase-config.js and set:

- window.ENABLE_REALTIME = true
- window.FIREBASE_CONFIG with your Firebase web config values

## 3) Deploy static files

Deploy these files to any static hosting:

- index.html
- styles.css
- script.js
- firebase-config.js

Examples: Netlify, Vercel, GitHub Pages, Firebase Hosting.

## 4) Verify realtime behavior

1. Open your deployed app in two different browsers/devices.
2. Login with admin / 12345678.
3. Add or complete a task in one browser.
4. The other browser should update instantly.

## Notes

- Login is currently a simple client-side check (admin / 12345678).
- For real security, move auth to Firebase Authentication or backend auth.
