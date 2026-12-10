/**
 * Tests for the 1.0.0 block deprecation.
 *
 * Posts saved with 1.0.0 must parse as valid blocks and migrate to the
 * current markup instead of showing the "unexpected or invalid content"
 * warning.
 */

/**
 * WordPress dependencies
 */
import {
	createBlock,
	getBlockType,
	parse,
	registerBlockType,
	serialize,
	unregisterBlockType,
} from '@wordpress/blocks';

/**
 * Internal dependencies
 */
import save from '../../src/save';
import deprecated from '../../src/deprecated';
import metadata from '../../src/block.json';

// Same stand-in as save.test.js. Block supports (alignment, color, spacing)
// are applied by @wordpress/block-editor hooks, which are not loaded here, so
// these tests cover the markup the block itself saves.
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

const { name } = metadata;
const [ v1 ] = deprecated;

// Exactly what 1.0.0 saved for a block left at its defaults.
const V1_DEFAULT_MARKUP = `<!-- wp:scroll-indicator/scroll-indicator -->
<div class="wp-block-scroll-indicator-scroll-indicator" style="--scroll-indicator-size:24px"><div class="scroll-indicator icon-mouse" role="presentation" data-hide-after-scrolling="false"><svg viewBox="0 0 24 38" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><rect x="1" y="1" width="22" height="36" rx="11" ry="11"></rect><line x1="12" y1="8" x2="12" y2="16" stroke-linecap="round" class="scroll-wheel"></line></svg><div class="scroll-text">Scroll down</div></div></div>
<!-- /wp:scroll-indicator/scroll-indicator -->`;

function registerCurrent() {
	registerBlockType( name, {
		...metadata,
		edit: () => null,
		save,
		deprecated,
	} );
}

function serializeWithV1( attributes ) {
	registerBlockType( name, {
		...metadata,
		attributes: v1.attributes,
		supports: v1.supports,
		edit: () => null,
		save: v1.save,
	} );
	const html = serialize( [ createBlock( name, attributes ) ] );
	unregisterBlockType( name );

	return html;
}

function expectMigrated( html ) {
	const [ block ] = parse( html );

	expect( block.isValid ).toBe( true );
	expect( block.validationIssues ).toEqual( [] );
	// Core logs "Block successfully updated" when a deprecation applies.
	expect( console ).toHaveInformed();

	const migrated = serialize( [ block ] );

	expect( migrated ).toContain( '<button type="button"' );
	expect( migrated ).not.toContain( 'role="presentation"' );

	// The migrated block must validate against the current save on reload.
	expect( parse( migrated )[ 0 ].isValid ).toBe( true );

	return block;
}

afterEach( () => {
	if ( getBlockType( name ) ) {
		unregisterBlockType( name );
	}
} );

describe( '1.0.0 deprecation', () => {
	it( 'migrates the markup 1.0.0 saved with default settings', () => {
		registerCurrent();
		const block = expectMigrated( V1_DEFAULT_MARKUP );

		expect( block.attributes.iconType ).toBe( 'mouse' );
		expect( block.attributes.showText ).toBe( true );
	} );

	it.each( [
		[ 'a custom size', { iconSize: 'custom', customSizeValue: '3rem' } ],
		[ 'hidden text', { showText: false, iconType: 'chevron-bounce' } ],
		[ 'custom text', { customText: 'Keep going', iconSize: 'XL' } ],
		[ 'hide after scrolling', { hideAfterScrolling: true } ],
	] )( 'migrates a block with %s', ( _label, attributes ) => {
		const html = serializeWithV1( attributes );

		registerCurrent();
		const block = expectMigrated( html );

		Object.entries( attributes )
			.filter( ( [ key ] ) => key !== 'hideAfterScrolling' )
			.forEach( ( [ key, value ] ) => {
				expect( block.attributes[ key ] ).toBe( value );
			} );
	} );

	it( 'carries core alignment over to the flow alignment', () => {
		expect(
			v1.migrate( { iconType: 'mouse', align: 'right' } )
		).toMatchObject( { align: 'right', flowAlign: 'right' } );
	} );

	it( 'drops font size, which 1.0.1 removed', () => {
		const migrated = v1.migrate( {
			fontSize: 'large',
			style: {
				typography: { fontSize: '20px' },
				spacing: { margin: { top: '10px' } },
			},
		} );

		expect( migrated.fontSize ).toBeUndefined();
		expect( migrated.style ).toEqual( {
			spacing: { margin: { top: '10px' } },
		} );
	} );

	it( 'leaves current markup to the current save', () => {
		registerCurrent();
		const html = serialize( [
			createBlock( name, { positionMode: 'fixed', align: 'right' } ),
		] );

		expect( parse( html )[ 0 ].isValid ).toBe( true );
	} );
} );
