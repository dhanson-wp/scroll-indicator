/**
 * Internal dependencies
 */
import {
	findNextBlock,
	focusScrollTarget,
	getScrollOffset,
	getScrollTarget,
	getScrollTargetDataAttributes,
	resolveScrollTarget,
	sanitizeAnchor,
} from '../../src/scroll-target';

describe( 'scroll target helpers', () => {
	it( 'falls back to the next screen for unknown targets', () => {
		expect( getScrollTarget( 'next-block' ) ).toBe( 'next-block' );
		expect( getScrollTarget( 'top' ) ).toBe( 'viewport' );
		expect( getScrollTarget( undefined ) ).toBe( 'viewport' );
	} );

	it( 'strips # and whitespace from anchors', () => {
		expect( sanitizeAnchor( '#features' ) ).toBe( 'features' );
		expect( sanitizeAnchor( ' my section ' ) ).toBe( 'mysection' );
		expect( sanitizeAnchor( 42 ) ).toBe( '' );
	} );

	it( 'clamps the offset to whole pixels between 0 and 500', () => {
		expect( getScrollOffset( '80' ) ).toBe( 80 );
		expect( getScrollOffset( 12.6 ) ).toBe( 13 );
		expect( getScrollOffset( -5 ) ).toBe( 0 );
		expect( getScrollOffset( 9000 ) ).toBe( 500 );
		expect( getScrollOffset( 'abc' ) ).toBe( 0 );
	} );

	it( 'saves no data attributes for the default behavior', () => {
		expect( getScrollTargetDataAttributes( {} ) ).toEqual( {} );
		expect(
			getScrollTargetDataAttributes( {
				scrollTarget: 'viewport',
				scrollOffset: 40,
			} )
		).toEqual( {} );
		expect(
			getScrollTargetDataAttributes( {
				scrollTarget: 'anchor',
				scrollAnchor: '  ',
			} )
		).toEqual( {} );
	} );

	it( 'saves the target and a non-zero offset', () => {
		expect(
			getScrollTargetDataAttributes( { scrollTarget: 'next-block' } )
		).toEqual( { 'data-scroll-target': 'next-block' } );
		expect(
			getScrollTargetDataAttributes( {
				scrollTarget: 'anchor',
				scrollAnchor: '#pricing',
				scrollOffset: 64,
			} )
		).toEqual( {
			'data-scroll-target': '#pricing',
			'data-scroll-offset': '64',
		} );
	} );

	describe( 'findNextBlock', () => {
		it( 'returns the next sibling block', () => {
			document.body.innerHTML =
				'<div id="indicator"></div><script></script><p id="next"></p>';

			expect(
				findNextBlock( document.getElementById( 'indicator' ) )
			).toBe( document.getElementById( 'next' ) );
		} );

		it( 'walks out of a Cover to the block after it', () => {
			document.body.innerHTML = `
				<div class="wp-block-cover">
					<span aria-hidden="true"></span>
					<div class="wp-block-cover__inner-container">
						<h1>Hero</h1>
						<div id="indicator"></div>
					</div>
				</div>
				<section id="next"></section>`;

			expect(
				findNextBlock( document.getElementById( 'indicator' ) )
			).toBe( document.getElementById( 'next' ) );
		} );

		it( 'returns null at the end of the page', () => {
			document.body.innerHTML = '<main><div id="indicator"></div></main>';

			expect(
				findNextBlock( document.getElementById( 'indicator' ) )
			).toBeNull();
		} );
	} );

	describe( 'resolveScrollTarget', () => {
		beforeEach( () => {
			document.body.innerHTML = `
				<div class="wp-block-scroll-indicator-scroll-indicator">
					<button id="indicator"></button>
				</div>
				<div id="after"></div>
				<div id="pricing"></div>`;
		} );

		const indicator = () => document.getElementById( 'indicator' );

		it( 'returns null without a saved target', () => {
			expect( resolveScrollTarget( indicator() ) ).toBeNull();
		} );

		it( 'resolves the next block from the block wrapper', () => {
			indicator().setAttribute( 'data-scroll-target', 'next-block' );

			expect( resolveScrollTarget( indicator() ) ).toBe(
				document.getElementById( 'after' )
			);
		} );

		it( 'resolves an anchor by id', () => {
			indicator().setAttribute( 'data-scroll-target', '#pricing' );

			expect( resolveScrollTarget( indicator() ) ).toBe(
				document.getElementById( 'pricing' )
			);
		} );

		it( 'returns null for a missing anchor', () => {
			indicator().setAttribute( 'data-scroll-target', '#missing' );

			expect( resolveScrollTarget( indicator() ) ).toBeNull();
		} );
	} );

	it( 'focuses a non-focusable target and cleans up its tabindex on blur', () => {
		document.body.innerHTML = '<section id="target"></section>';
		const target = document.getElementById( 'target' );

		focusScrollTarget( target );

		expect( document.activeElement ).toBe( target );
		expect( target.getAttribute( 'tabindex' ) ).toBe( '-1' );

		target.blur();

		expect( target.hasAttribute( 'tabindex' ) ).toBe( false );
	} );
} );
