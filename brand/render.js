// Renders the WordPress.org icon and banners from wporg-art.html.
// Usage, from the repo root:
//   npm pack @fontsource/schibsted-grotesk @fontsource/jetbrains-mono --pack-destination /tmp
//   (extract them into brand/node_modules/@fontsource/<name>/), then
//   node brand/render.js
// Needs Playwright with Chromium and Python Pillow.
const { chromium } = require( 'playwright' );
const { execFileSync } = require( 'child_process' );
const path = require( 'path' );
( async () => {
	const dir = __dirname;
	const out = path.join( dir, '..', '.wordpress-org' );
	const browser = await chromium.launch();
	const page = await browser.newPage( { deviceScaleFactor: 2, viewport: { width: 1700, height: 900 } } );
	await page.goto( 'file://' + path.join( dir, 'wporg-art.html' ) );
	await page.evaluate( () => document.fonts.ready );
	await page.locator( '#icon' ).screenshot( { path: '/tmp/icon@2x.png', omitBackground: true } );
	await page.locator( '#banner' ).screenshot( { path: '/tmp/banner@2x.png' } );
	await browser.close();
	execFileSync( 'python3', [ '-c', `
from PIL import Image
i=Image.open('/tmp/icon@2x.png').convert('RGBA');b=Image.open('/tmp/banner@2x.png').convert('RGB')
o='${ out }/'
i.resize((256,256),Image.LANCZOS).save(o+'icon-256x256.png');i.resize((128,128),Image.LANCZOS).save(o+'icon-128x128.png')
b.resize((1544,500),Image.LANCZOS).save(o+'banner-1544x500.png');b.resize((772,250),Image.LANCZOS).save(o+'banner-772x250.png')
` ] );
} )();
