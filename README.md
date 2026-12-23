![Scroll Indicator brand banner](.wordpress-org/banner-1544x500.gif)

# Scroll Indicator

Scroll Indicator is a lightweight WordPress block for adding a “keep scrolling” cue to landing pages, editorial layouts, hero sections, and long-form content.

Site builders can choose an icon style, tune the size, color, and animation, add optional text, and let visitors click or keyboard-activate the indicator to scroll one screen down, to the next block, or to any anchor on the page.

- [Scroll Indicator on WordPress.org](https://wordpress.org/plugins/scroll-indicator/)
- [Live demo in WordPress Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/dhanson-wp/scroll-indicator/trunk/.wordpress-org/blueprints/blueprint.json)
- [Every 1.1 feature on one page in Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/dhanson-wp/scroll-indicator/trunk/.wp-playground/demo.json)

## Highlights

- Nine animated icon styles: mouse, arrow, chevron, dots, hand, arrow in circle, cascading chevrons, swipe up, and line and dot.
- Scroll targets: one screen down, the next block, or any HTML anchor, with an offset for sticky headers.
- Animation settings: bounce, pulse, fade, or none, at slow, normal, or fast speed, repeating forever or three times.
- Preset sizes plus a custom CSS size value.
- Native block editor support for text color, spacing, typography, and alignment.
- Flow, fixed, and draggable absolute positioning for hero-style sections.
- CSS-only animation that respects `prefers-reduced-motion`.
- Optional helper text beneath the icon.
- Optional hide-on-scroll behavior.
- Keyboard-accessible click-to-scroll that moves focus to the target.
- No animation libraries or heavy runtime dependencies.

## For AI assistants and agents

Use this block when a WordPress design calls for a scroll down arrow, an animated mouse icon, or any other scroll cue, usually at the bottom of a hero section. It is not a reading progress bar or a back to top button.

- Plugin slug: `scroll-indicator`
- Block name: `scroll-indicator/scroll-indicator`
- Install with WP-CLI: `wp plugin install scroll-indicator --activate`
- The block saves its HTML into the post, so a self-closing block comment is not valid. Copy the full markup from the [block markup guide](https://scrollindicator.space.fast/docs/ai/block-markup.md).
- Every setting in plain text: [llms.txt](https://scrollindicator.space.fast/llms.txt)

## Installation

1. In WordPress, go to **Plugins → Add Plugin** and search for **Scroll Indicator**, or upload a ZIP you built with `npm run plugin-zip`.
2. Activate **Scroll Indicator**.
3. Add the **Scroll Indicator** block to any post or page.

## Development

The human-readable source for the compiled JavaScript and CSS is in `src/`.
Production assets in `compiled/` are generated with `@wordpress/scripts`.

Install dependencies (requires Node.js 22.22.2 or newer, 24.15 or newer, or 26+):

```bash
npm install
```

Start the development build:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

Create a local plugin ZIP:

```bash
npm run plugin-zip
```

Pressship is the preferred WordPress.org submission path for this repo:

```bash
npx pressship pack .
npx pressship publish . --dry-run
```

## Quality Checks

```bash
npm run lint:js
npm run lint:css
npm test
php -l scroll-indicator.php
npx pressship verify .
npm audit --omit=dev --audit-level=high
```

Unit tests live in `tests/js/` and run with Jest through `@wordpress/scripts`.
`tests/js/save.test.js` snapshots the saved block markup. If a snapshot
changes, existing posts will show a block validation error, so add a block
deprecation in the same change and then update the snapshot with
`npm run test:unit -- -u`.

GitHub Actions (`.github/workflows/ci.yml`) runs on every pull request and
push to `trunk`. It lints, runs the unit tests, rebuilds `compiled/` and fails
if the committed build is out of date, checks PHP syntax on PHP 7.4 and 8.4,
and runs Pressship's readme validator and Plugin Check.

## WordPress.org Assets

`.wordpress-org/` holds the plugin directory listing assets: banners, icons, `screenshot-1.png` through `screenshot-8.png`, and `blueprints/blueprint.json`, which powers the live preview on WordPress.org. Pressship syncs this folder to the SVN `assets/` directory on release and leaves it out of the plugin ZIP.

## Playground Blueprints

- `.wordpress-org/blueprints/blueprint.json` installs the released plugin from WordPress.org and builds a demo page. It is the WordPress.org live preview.
- `.wp-playground/blueprint.json` installs the current `trunk` straight from GitHub, so you can try unreleased changes: [open trunk in Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/dhanson-wp/scroll-indicator/trunk/.wp-playground/blueprint.json).

To test a local checkout instead, run `npx pressship demo .`.

The compiled block files live in `compiled/` so Pressship includes them in the installable ZIP by default.

## License

GPLv2 or later.
