/**
 * Snapshot tests for the saved block markup.
 *
 * The block is static, so any change to this markup makes existing posts
 * fail block validation unless a matching deprecation is added. If one of
 * these snapshots changes, add a deprecation in the same pull request.
 */

/**
 * WordPress dependencies
 */
import { renderToString } from '@wordpress/element';

/**
 * Internal dependencies
 */
import save from '../../src/save';
import metadata from '../../src/block.json';

// @wordpress/block-editor is provided by WordPress at runtime and is not a
// dev dependency, so stand in a minimal useBlockProps.save that adds the
// generated block class the same way core does.
jest.mock(
	'@wordpress/block-editor',
	() => ( {
		useBlockProps: {
			save: ( props = {} ) => ( {
				...props,
				className: [
					'wp-block-scroll-indicator-scroll-indicator',
					props.className,
				]
					.filter( Boolean )
					.join( ' ' ),
			} ),
		},
	} ),
	{ virtual: true }
);

const defaults = Object.fromEntries(
	Object.entries( metadata.attributes )
		.filter( ( [ , definition ] ) => 'default' in definition )
		.map( ( [ name, definition ] ) => [ name, definition.default ] )
);

const render = ( attributes = {} ) =>
	renderToString( save( { attributes: { ...defaults, ...attributes } } ) );

describe( 'save', () => {
	it.each( Object.keys( require( '../../src/icons' ).ICON_COMPONENTS ) )(
		'renders the %s icon',
		( iconType ) => {
			expect( render( { iconType } ) ).toMatchSnapshot();
		}
	);

	it( 'renders without text and with a custom size', () => {
		expect(
			render( {
				showText: false,
				iconSize: 'custom',
				customSizeValue: '3rem',
			} )
		).toMatchSnapshot();
	} );

	it( 'renders custom text', () => {
		expect( render( { customText: 'Keep going' } ) ).toMatchSnapshot();
	} );

	it( 'renders fixed positioning from core alignment', () => {
		expect(
			render( { positionMode: 'fixed', align: 'right' } )
		).toMatchSnapshot();
	} );

	it( 'renders absolute positioning', () => {
		expect(
			render( { positionMode: 'absolute', absoluteX: 20, absoluteY: 75 } )
		).toMatchSnapshot();
	} );

	it( 'renders left flow alignment', () => {
		expect( render( { flowAlign: 'left' } ) ).toMatchSnapshot();
	} );

	it( 'renders animation settings', () => {
		expect(
			render( {
				animationStyle: 'fade',
				animationSpeed: 'slow',
				animationRepeat: 'three',
			} )
		).toMatchSnapshot();
	} );

	it( 'renders animation settings with alignment and position', () => {
		expect(
			render( {
				positionMode: 'fixed',
				align: 'left',
				animationStyle: 'none',
			} )
		).toMatchSnapshot();
	} );

	it( 'renders a next block target with an offset', () => {
		expect(
			render( { scrollTarget: 'next-block', scrollOffset: 80 } )
		).toMatchSnapshot();
	} );

	it( 'renders an anchor target', () => {
		expect(
			render( { scrollTarget: 'anchor', scrollAnchor: 'features' } )
		).toMatchSnapshot();
	} );

	it( 'renders with hiding after scrolling turned off', () => {
		expect( render( { hideAfterScrolling: false } ) ).toMatchSnapshot();
	} );

	it( 'renders a scroll target together with animation settings', () => {
		expect(
			render( {
				scrollTarget: 'anchor',
				scrollAnchor: 'pricing',
				animationStyle: 'bounce',
				animationSpeed: 'fast',
			} )
		).toMatchSnapshot();
	} );
} );
