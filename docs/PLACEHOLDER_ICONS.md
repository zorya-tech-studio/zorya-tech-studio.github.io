# Placeholder icons and apps in preparation

These apps are on the site before their release. Their icons are temporary drawings in one shared style, made from `docs/placeholder-icons/<slug>.svg`. They are not the store icons.

## When the real icon is chosen

Replace both files of the app, then delete its row here and its SVG source:

- `public/apps/<slug>/icon.png` (512 × 512)
- `public/apps/<slug>/icon-128.webp` (128 × 128)

## On release day

Set `status: 'released'` instead of `'preparing'` in `src/data/apps.js` and move the entry to the top of the array. Do this only when the app is live on Google Play.

Before that, for every app: compare its privacy page with the merged release manifest and with the SDKs in the uploaded build. If they differ, correct the page before the build is uploaded.

- CNC Lathe Trainer, Pipefitter ISO, Ladder Logic Lab: the page names Firebase Crashlytics as the release plans do; check that it is really connected.
- Telescope Eyepiece Calculator: check that the real AdMob ids and `google-services.json` are in the build.

## Apps

| Slug                 | Files to replace                                                                          | App repo                         |
| -------------------- | ----------------------------------------------------------------------------------------- | -------------------------------- |
| `telescope-eyepiece` | `public/apps/telescope-eyepiece/icon.png`, `public/apps/telescope-eyepiece/icon-128.webp` | `flutter-app-telescope-eyepiece` |
| `cnc-lathe-trainer`  | `public/apps/cnc-lathe-trainer/icon.png`, `public/apps/cnc-lathe-trainer/icon-128.webp`   | `flutter-app-cnc-lathe-trainer`  |
| `pipefitter-iso`     | `public/apps/pipefitter-iso/icon.png`, `public/apps/pipefitter-iso/icon-128.webp`         | `flutter-app-pipefitter-iso`     |
| `ladder-logic-lab`   | `public/apps/ladder-logic-lab/icon.png`, `public/apps/ladder-logic-lab/icon-128.webp`     | `flutter-app-ladder-logic-lab`   |
