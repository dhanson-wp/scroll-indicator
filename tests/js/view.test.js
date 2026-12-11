/**
 * Front-end behavior of view.js: click to scroll one viewport and hide the
 * indicator after the visitor scrolls.
 */
describe( 'view script', () => {
	let indicator;

	function load( markup ) {
		jest.resetModules();
		document.body.innerHTML = markup;
		indicator = document.querySelector( '.scroll-indicator' );

		window.matchMedia = jest.fn( () => ( {
			matches: false,
			addEventListener: jest.fn(),
		} ) );
		window.scrollTo = jest.fn();
		window.requestAnimationFrame = ( callback ) => callback();
		window.innerHeight = 800;
		window.scrollY = 0;

		require( '../../src/view' );
		document.dispatchEvent( new Event( 'DOMContentLoaded' ) );
	}

	beforeEach( () => {
		load(
			'<button type="button" class="scroll-indicator">Scroll down</button>'
		);
	} );

	it( 'scrolls one viewport down on click', () => {
		window.scrollY = 100;
		indicator.click();

		expect( window.scrollTo ).toHaveBeenCalledWith( {
			top: 900,
			behavior: 'smooth',
		} );
	} );

	it( 'hides the indicator after scrolling and shows it again at the top', () => {
		expect( indicator.style.visibility ).toBe( 'visible' );

		window.scrollY = 200;
		window.dispatchEvent( new Event( 'scroll' ) );

		expect( indicator.style.visibility ).toBe( 'hidden' );
		expect( indicator.getAttribute( 'aria-hidden' ) ).toBe( 'true' );
		expect( indicator.getAttribute( 'tabindex' ) ).toBe( '-1' );

		window.scrollY = 0;
		window.dispatchEvent( new Event( 'scroll' ) );

		expect( indicator.style.visibility ).toBe( 'visible' );
		expect( indicator.hasAttribute( 'aria-hidden' ) ).toBe( false );
		expect( indicator.hasAttribute( 'tabindex' ) ).toBe( false );
	} );

	it( 'scrolls to the next block, minus the offset, and focuses it', () => {
		load( `
			<div class="wp-block-scroll-indicator-scroll-indicator">
				<button type="button" class="scroll-indicator"
					data-scroll-target="next-block" data-scroll-offset="60">
					Scroll down
				</button>
			</div>
			<section id="next"></section>` );
		const next = document.getElementById( 'next' );
		next.getBoundingClientRect = () => ( { top: 700 } );
		window.scrollY = 100;

		indicator.click();

		expect( window.scrollTo ).toHaveBeenCalledWith( {
			top: 740,
			behavior: 'smooth',
		} );
		expect( document.activeElement ).toBe( next );
	} );

	it( 'scrolls to an anchor without smooth scrolling for reduced motion', () => {
		window.matchMedia = jest.fn( () => ( {
			matches: true,
			addEventListener: jest.fn(),
		} ) );
		jest.resetModules();
		document.body.innerHTML = `
			<button type="button" class="scroll-indicator"
				data-scroll-target="#pricing">Scroll down</button>
			<div id="pricing"></div>`;
		indicator = document.querySelector( '.scroll-indicator' );
		document.getElementById( 'pricing' ).getBoundingClientRect = () => ( {
			top: 1500,
		} );
		require( '../../src/view' );
		document.dispatchEvent( new Event( 'DOMContentLoaded' ) );

		indicator.click();

		expect( window.scrollTo ).toHaveBeenCalledWith( {
			top: 1500,
			behavior: 'auto',
		} );
	} );

	it( 'falls back to one screen when the anchor is missing', () => {
		load(
			'<button type="button" class="scroll-indicator" data-scroll-target="#missing">Scroll down</button>'
		);
		window.scrollY = 0;

		indicator.click();

		expect( window.scrollTo ).toHaveBeenCalledWith( {
			top: 800,
			behavior: 'smooth',
		} );
	} );

	it( 'stays visible when hiding after scrolling is turned off', () => {
		load(
			'<button type="button" class="scroll-indicator" data-hide-after-scrolling="false">Scroll down</button>'
		);

		window.scrollY = 400;
		window.dispatchEvent( new Event( 'scroll' ) );

		expect( indicator.style.visibility ).toBe( '' );
		expect( indicator.hasAttribute( 'aria-hidden' ) ).toBe( false );
	} );
} );
