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
- Telescope Eyepiece Calculator, Trombone Slide Chart & Tuner, French Horn Fingering Chart, Oboe & Bassoon Fingering Chart, Doodle Melody: Draw Music, Bird Card Game: Bid & Trump: check that the real AdMob ids and `google-services.json` are in the build.
- Lyre Tuner: Harp Songs, Chords: Unity removed, Crashlytics connected, real AdMob ids in the build.
- Phonetic Alphabet: Speller: the page names AdMob, the consent form and Crashlytics as the release plan does; check that all three are really built.
- Maritime Signal Flags: the page says that the app shows no ads and names Crashlytics. If ads are added, change the page before that build is uploaded; check that Crashlytics is connected.
- Command Line Practice Lab: the page says that the app has no ads and no crash reporting. If Crashlytics is added, change the page first.
- Reflexology Map: Foot & Hand: the page names AdMob and Crashlytics; check that ads are switched on in the release build, with real AdMob ids and `google-services.json`.
- Essential Oils Guide & Blends: has its real icon, so it is not in the table below; its status is switched like the others. Check the real AdMob ids.
- Ember Swarm: Survive the Night: has its real icon, so it is not in the table below; its status is switched like the others. Check the real AdMob ids.

## Apps

| Slug                     | Files to replace                                                                                  | App repo                             |
| ------------------------ | ------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `telescope-eyepiece`     | `public/apps/telescope-eyepiece/icon.png`, `public/apps/telescope-eyepiece/icon-128.webp`         | `flutter-app-telescope-eyepiece`     |
| `cnc-lathe-trainer`      | `public/apps/cnc-lathe-trainer/icon.png`, `public/apps/cnc-lathe-trainer/icon-128.webp`           | `flutter-app-cnc-lathe-trainer`      |
| `pipefitter-iso`         | `public/apps/pipefitter-iso/icon.png`, `public/apps/pipefitter-iso/icon-128.webp`                 | `flutter-app-pipefitter-iso`         |
| `ladder-logic-lab`       | `public/apps/ladder-logic-lab/icon.png`, `public/apps/ladder-logic-lab/icon-128.webp`             | `flutter-app-ladder-logic-lab`       |
| `trombone`               | `public/apps/trombone/icon.png`, `public/apps/trombone/icon-128.webp`                             | `flutter-app-trombone`               |
| `french-horn`            | `public/apps/french-horn/icon.png`, `public/apps/french-horn/icon-128.webp`                       | `flutter-app-french-horn`            |
| `oboe-bassoon`           | `public/apps/oboe-bassoon/icon.png`, `public/apps/oboe-bassoon/icon-128.webp`                     | `flutter-app-oboe-bassoon`           |
| `lyre-harp`              | `public/apps/lyre-harp/icon.png`, `public/apps/lyre-harp/icon-128.webp`                           | `flutter-app-lyre-harp`              |
| `draw-music`             | `public/apps/draw-music/icon.png`, `public/apps/draw-music/icon-128.webp`                         | `flutter-app-draw-music`             |
| `nato-phonetic-alphabet` | `public/apps/nato-phonetic-alphabet/icon.png`, `public/apps/nato-phonetic-alphabet/icon-128.webp` | `flutter-app-nato-phonetic-alphabet` |
| `maritime-signal-flags`  | `public/apps/maritime-signal-flags/icon.png`, `public/apps/maritime-signal-flags/icon-128.webp`   | `flutter-app-maritime-signal-flags`  |
| `command-line-lab`       | `public/apps/command-line-lab/icon.png`, `public/apps/command-line-lab/icon-128.webp`             | `flutter-app-command-line-lab`       |
| `reflexology-map`        | `public/apps/reflexology-map/icon.png`, `public/apps/reflexology-map/icon-128.webp`               | `flutter-app-reflexology`            |
| `bird-card-game`         | `public/apps/bird-card-game/icon.png`, `public/apps/bird-card-game/icon-128.webp`                 | `flutter-game-rook`                  |
