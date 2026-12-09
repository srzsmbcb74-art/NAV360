# NAV 360 v10.5.4

Upload the contents of this folder to the repository root, preserving folders. Do not flatten the ZIP. GitHub Pages serves index.html.

- index.html: UI markup and original inline event bindings
- css/: ordered stylesheets, with separate light-mode artwork treatment
- js/: classic feature scripts in original execution order; app-core.js retains shared map, routing, trip and settings logic
- assets/: original images, default avatars, journey and startup artwork
- sw.js: offline shell cache; manifest.json and root icons: PWA

This is a compatibility-first split, not a complete ES-module or backend security migration. Existing browser storage keys and account logic are unchanged. External libraries and API calls are still required for online features.

Default avatars use pre-rendered tonal palettes per theme, rather than global hue rotation. Custom uploaded photos are not recoloured.

Achievement cards: locked 55% opacity, unlocked 100%. Decorative achievement artwork and profile banners are temporarily removed; unlock records and saved background selections remain intact.
