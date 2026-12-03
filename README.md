# Visha's Christmas Advent Calendar

A separate React + Vite project based on the uploaded rose-Christmas Advent Calendar.

## Dates
December 5–25, 2026 (21 doors).

## Run locally
```bash
npm install
npm run dev
```

## Before sharing
1. Edit `src/data/personalContent.js` with your personal messages and memories.
2. Edit `src/data/cloudinaryImages.js` with THIS friend's photos, certificate, QR code and audio URLs.
3. Update `src/data/settings.js` with sender name and set `testMode: false` before deployment.
4. Run `npm run build`.

## Deploy
Create a separate GitHub repository for this folder, then import that repository as a separate Vercel project. Repeat for the other two folders.

## Progress
This folder uses a unique localStorage key for visha, so it does not share opened-door progress with the other calendars. Progress is browser-specific; it is not synchronised across devices.
