# Brand assets

Source files for the plugin's WordPress.org art. Reuse these; don't redraw the mark.

- `logo.svg`: app icon. Ember trail mark on Ink (#0B0D0E), 512 square, 112 corner radius.
- `mark.svg`: the bare Ember trail mark (Ember #FF7A45) with a tight viewBox, for banners and inline use.
- `logo-animated.svg`: the app icon in motion, and the source of the banner's motion. A dot drops into the chevron every three seconds. Still for visitors who prefer reduced motion.
- `wporg-art.html`: layout for `.wordpress-org/icon-*.png` and `banner-*.gif` (Schibsted Grotesk and JetBrains Mono, from Fontsource).
- `render.js`: writes the two PNG icons into `.wordpress-org/`. See the comment at the top for setup.
- `animate.js`: writes the two animated GIF banners and `icon.svg` into `.wordpress-org/`. The first GIF frame is the finished banner, so still previews look right.

Palette: Ink #0B0D0E, Graphite #141719, Line #23282B, Bone #ECEDE9, Ash #8C9390, Ember #FF7A45.
