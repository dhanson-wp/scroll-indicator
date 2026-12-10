/**
 * Front-end behavior of view.js: click to scroll one viewport and hide the
 * indicator after the visitor scrolls.
 */
describe( 'view script', () => {
	let indicator;

	beforeEach( () => {
		jest.resetModules();
		document.body.innerHTML =
			'<button type="button" class="scroll-indicator">Scroll down</button>';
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
} );
