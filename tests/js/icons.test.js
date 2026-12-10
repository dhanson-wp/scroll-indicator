/**
 * Internal dependencies
 */
import { getIconType, getSizeValue, ICON_COMPONENTS } from '../../src/icons';

describe( 'icon helpers', () => {
	it( 'maps preset sizes and falls back to 24px', () => {
		expect( getSizeValue( 'S' ) ).toBe( '18px' );
		expect( getSizeValue( 'XL' ) ).toBe( '48px' );
		expect( getSizeValue( 'XXL' ) ).toBe( '24px' );
	} );

	it( 'accepts valid custom CSS sizes only', () => {
		expect( getSizeValue( 'custom', ' 3.5rem ' ) ).toBe( '3.5rem' );
		expect( getSizeValue( 'custom', '10vh' ) ).toBe( '10vh' );
		expect( getSizeValue( 'custom', 'calc(1px + 1em)' ) ).toBe( '24px' );
		expect( getSizeValue( 'custom', '20px; color: red' ) ).toBe( '24px' );
		expect( getSizeValue( 'custom', 40 ) ).toBe( '24px' );
	} );

	it( 'only allows registered icon types', () => {
		Object.keys( ICON_COMPONENTS ).forEach( ( type ) => {
			expect( getIconType( type ) ).toBe( type );
		} );
		expect( getIconType( 'toString' ) ).toBe( 'mouse' );
		expect( getIconType( undefined ) ).toBe( 'mouse' );
	} );
} );
