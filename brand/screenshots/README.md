# WordPress.org screenshots

All nine screenshots are 1920x1200 and come from a real WordPress Playground site running trunk.

1. Build `fonts.css` with base64 `@font-face` rules for Schibsted Grotesk 400/600/700 and JetBrains Mono 400 (Fontsource packages).
2. `node capture.js` (with Playwright and Chromium) builds the demo pages in Playground and writes the front-end (`f*.png`), phone (`phone.png`), and editor (`e*.png`) shots to the working directory.
3. Open `phone-frame.html` next to `phone.png` and screenshot `#s` at 1600x1000, device scale 1.2, for `f4-phone.png`.
4. Copy them to `.wordpress-org/screenshot-1..9.png` in this order: f1-hero, f2-icons, f3-cards, f4-phone, f5-sizes, e6-settings, e7-scroll, e8-anim, e9-position.

The front-end shots hide the theme header, title, and search block, and pause icon animations, so each frame is clean.
