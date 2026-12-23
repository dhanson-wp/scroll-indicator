=== Scroll Indicator ===
Contributors: dhansondesigns
Tags: scroll down, scroll indicator, arrow, hero, block
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.1.2
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

An animated scroll down arrow or mouse icon block for hero sections. Nine icons, click to scroll, accessible, and no jQuery.

== Description ==

**[Try the live demo](https://wordpress.org/plugins/scroll-indicator/?preview=1)** in WordPress Playground. No install needed.

Scroll Indicator adds an animated scroll down arrow, mouse icon, or other scroll cue to landing pages, hero sections, editorial layouts, and long-form content. It gives visitors a clear visual cue that there is more to explore below the fold.

Choose from multiple icon styles, adjust the size, use native WordPress text color controls, add optional helper text, and let visitors click or keyboard-activate the indicator to move smoothly down the page.

The block is intentionally lightweight. Animations are handled with CSS, respect reduced-motion preferences, and the front-end script is limited to click-to-scroll and automatic hide-on-scroll behavior.

= Key Features =

* Nine icon styles: mouse, arrow, chevron, dots, hand, arrow in circle, cascading chevrons, swipe up, and line and dot.
* Preset sizes plus a custom CSS size value.
* Native block editor controls for text color, spacing, typography, and alignment.
* Fixed screen positioning and draggable absolute positioning for hero-style sections.
* CSS-only animation that respects the visitor's reduced-motion preference.
* Scroll to the next screen, the next block, or any block's HTML anchor, with an offset for sticky headers.
* Animation controls: swap the icon's animation for bounce, pulse or fade, turn it off, change the speed, or play it three times and stop.
* Optional text label beneath the icon.
* Automatic hide-on-scroll behavior, which you can turn off.
* Keyboard-accessible click-to-scroll interaction.
* No animation libraries or heavy runtime dependencies.

= Using an AI assistant? =

Ask it to "install the Scroll Indicator plugin (slug: scroll-indicator) and add the block to the bottom of my hero section." The [AI guide](https://scrollindicator.space.fast/docs/ai/) has copy-ready prompts and block markup, and [llms.txt](https://scrollindicator.space.fast/llms.txt) lists every setting in plain text.

= Development =

The human-readable source for the compiled JavaScript and CSS is included in this plugin package under `src/`.

The generated files in `compiled/` are built from `src/index.js`, `src/view.js`, and the SCSS files in `src/` using `@wordpress/scripts`. To rebuild them, run:

1. `npm install`
2. `npm run build`

The public source repository is maintained at https://github.com/dhanson-wp/scroll-indicator.

= Enjoying Scroll Indicator? =

A [quick review on WordPress.org](https://wordpress.org/support/plugin/scroll-indicator/reviews/#new-post) helps other site builders find the block. Found a bug or have an idea? Open a thread in the [support forum](https://wordpress.org/support/plugin/scroll-indicator/) or on [GitHub](https://github.com/dhanson-wp/scroll-indicator/issues).

= Good For =

* Landing page hero sections.
* Editorial introductions.
* Long-form stories and portfolios.
* Product pages where visitors should continue below the fold.
* Any layout that needs a subtle, branded scroll cue.

== Installation ==

1. Upload the `scroll-indicator` folder to the `/wp-content/plugins/` directory, or install it through the WordPress Plugins screen.
2. Activate the plugin through the Plugins screen in WordPress.
3. Open the block editor and add the Scroll Indicator block.
4. Choose an icon style, size, color, and optional label.

== Frequently Asked Questions ==

= How do I add a scroll down arrow to a Cover block or hero section? =

Add the Scroll Indicator block inside the Cover or Group block, pick an arrow, chevron, or mouse icon, and set its position to Absolute. Then drag it to the bottom of the section.

= Is this a reading progress bar or a back to top button? =

No. It is a cue that invites visitors to scroll down, usually at the bottom of the first screen. It does not track reading progress or scroll back to the top.

= Does this plugin require a JavaScript animation library? =

No. Animations are handled with CSS. The front-end script only powers click-to-scroll and the optional hide-on-scroll behavior.

= Can I change the icon color? =

Yes. The block uses WordPress core text color support, so colors can be managed through the block editor.

= Does it support reduced motion preferences? =

Yes. The animated effects only run when the visitor has not requested reduced motion.

= Is the indicator keyboard accessible? =

Yes. The front-end indicator is saved as a keyboard-focusable button-like control with an accessible label.

= Will the block work without JavaScript? =

The icon and optional text still render without JavaScript. JavaScript is only needed for click-to-scroll and automatic hide-on-scroll behavior.

== Screenshots ==

1. The block on a full-height hero, inviting the visitor down the page.
2. Nine icon styles, from a classic mouse to a swipe-up hand for mobile.
3. The same block fits any design: pick the icon, label, and color for each page.
4. On phones, the swipe-up icon gives a clear, touch-friendly cue.
5. Four preset sizes plus any CSS size, in any color.
6. Block settings in the editor: icon type, size, and label.
7. Scroll behavior settings: scroll one screen, to the next block, or to any anchor, with an offset for sticky headers.
8. Animation settings: style, speed, and whether it repeats forever or plays three times.
9. Absolute positioning pins the indicator anywhere inside a Cover or Group.

== Changelog ==

= 1.1.2 =

* The live preview on WordPress.org now shows the scroll indicator as soon as the page loads, along with all nine icon styles. The block itself has not changed.

= 1.1.1 =

* Fix: The block now looks right straight after you install it from the block inserter. Before, the icon filled the page until you reloaded the editor.
* New block icon, so Scroll Indicator is easier to spot in the inserter.
* Find the block in the inserter by searching for terms such as "scroll down", "down arrow", or "hero".
* Much smaller download: about 45 KB instead of 227 KB.

= 1.1.0 =

* New: Scroll behavior settings. Scroll to the next screen, the next block (including the section after a Cover), or a block's HTML anchor, with an optional offset for sticky headers. Keyboard focus follows the scroll.
* New: Hide after scrolling toggle. The indicator can now stay visible after the visitor scrolls.
* New: Animation settings. Choose the icon's own animation, bounce, pulse, fade or none, set the speed, and choose whether it repeats forever or plays three times.
* New: Four icons: arrow in circle, cascading chevrons, swipe up, and line and dot. All nine icons are registered with the WordPress Icons API.
* New: Live demo and Rate links on the Plugins screen.
* Existing blocks keep working without changes.

= 1.0.3 =

* Replace the deprecated alignment and button-group pickers with current editor controls.
* Add a block deprecation so blocks saved with 1.0.0 migrate cleanly.
* Raise the minimum WordPress version to 6.6 and test up to 7.2.
* Update build tools and add unit tests and CI.

= 1.0.2 =

* Register the five icons with the WordPress 7.1 Icons API so they can be reused in the core Icon block.
* Add screenshots and a WordPress Playground blueprint with a demo page for the plugin directory's live preview.

= 1.0.1 =

* Add the WordPress.org owner username to the contributors list.
* Include and document the human-readable source for compiled JavaScript and CSS.
* Prepare the plugin for WordPress.org submission with packaged compiled assets, cleaner repository hygiene, and improved editor positioning controls.
* Improve accessibility with a real button element, reduced-motion-aware scrolling, and automatic hide-on-scroll behavior.
* Add WordPress 7.0 testing metadata.

= 1.0.0 =

* Initial release.
