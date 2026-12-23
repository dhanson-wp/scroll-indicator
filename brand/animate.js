// Renders the animated WordPress.org banners from wporg-art.html, using the
// motion in logo-animated.svg, and copies that SVG to .wordpress-org/icon.svg.
// Usage, from the repo root (see render.js for the font setup):
//   node brand/animate.js
// Needs Playwright with Chromium and ffmpeg. Set CHROMIUM_PATH to use another
// Chromium build.
const { chromium } = require( 'playwright' );
const { execFileSync } = require( 'child_process' );
const fs = require( 'fs' );
const os = require( 'os' );
const path = require( 'path' );

const FPS = 25;
const LOOP = 3; // Seconds. Matches the duration in logo-animated.svg.
const START = 0.64; // The mark is at rest before START and after END.
const END = 1.68;

( async () => {
	const out = path.join( __dirname, '..', '.wordpress-org' );
	const logo = path.join( __dirname, 'logo-animated.svg' );
	const tmp = fs.mkdtempSync( path.join( os.tmpdir(), 'banner-' ) );
	const svg = fs.readFileSync( logo, 'utf8' );
	const css = svg
		.match( /<style>([\s\S]*?)<\/style>/ )[ 1 ]
		.replaceAll( 'circle,path{', ':where(#hero) circle,:where(#hero) path{' );
	const mark = svg.match( /<g fill[\s\S]*<\/g>/ )[ 0 ];

	const browser = await chromium.launch( {
		executablePath: process.env.CHROMIUM_PATH,
	} );
	const page = await browser.newPage( {
		deviceScaleFactor: 2,
		viewport: { width: 1700, height: 900 },
	} );
	await page.goto( 'file://' + path.join( __dirname, 'wporg-art.html' ) );
	await page.evaluate(
		( args ) => {
			const style = document.createElement( 'style' );
			style.textContent = args.css;
			document.head.append( style );
			const hero = document.querySelector( '#banner > svg' );
			hero.id = 'hero';
			hero.setAttribute( 'viewBox', '120 80 272 348' );
			hero.innerHTML = args.mark;
			return document.fonts.ready;
		},
		{ css, mark }
	);

	// The first frame is the finished mark, held for the whole rest period, so
	// a still preview of the GIF looks like the original banner.
	const rest = LOOP - ( END - START );
	const list = [];
	const count = Math.round( ( END - START ) * FPS );
	for ( let i = 0; i < count; i++ ) {
		await page.evaluate( ( ms ) => {
			for ( const animation of document.getAnimations() ) {
				animation.pause();
				animation.currentTime = ms;
			}
		}, ( START + i / FPS ) * 1000 );
		const file = path.join( tmp, `${ String( i ).padStart( 3, '0' ) }.png` );
		await page.locator( '#banner' ).screenshot( { path: file } );
		list.push( `file '${ file }'\nduration ${ i ? 1 / FPS : rest }` );
	}
	await browser.close();
	const concat = path.join( tmp, 'frames.txt' );
	fs.writeFileSync( concat, list.join( '\n' ) );

	for ( const size of [ '1544:500', '772:250' ] ) {
		const filter =
			`scale=${ size }:flags=lanczos,split[a][b];` +
			'[a]palettegen=stats_mode=full[p];' +
			'[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle';
		execFileSync( 'ffmpeg', [
			...[ '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0' ],
			...[ '-i', concat, '-filter_complex', filter, '-fps_mode', 'vfr' ],
			...[ '-final_delay', String( 100 / FPS ), '-loop', '0' ],
			path.join( out, `banner-${ size.replace( ':', 'x' ) }.gif` ),
		] );
	}
	fs.copyFileSync( logo, path.join( out, 'icon.svg' ) );
} )();
