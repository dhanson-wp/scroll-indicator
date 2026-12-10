/**
 * Internal dependencies
 */
import {
	getAbsoluteCoordinate,
	getAlignmentClassName,
	getAlignmentFromScreenPosition,
	getFlowAlignment,
	getPositionClassNames,
	getPositionMode,
	getPositionStyle,
	getScreenPosition,
	getScreenPositionFromAlignment,
} from '../../src/position';

describe( 'position helpers', () => {
	it( 'falls back to safe defaults for unknown values', () => {
		expect( getPositionMode( 'sticky' ) ).toBe( 'flow' );
		expect( getScreenPosition( 'top-left' ) ).toBe( 'bottom-center' );
		expect( getFlowAlignment( 'justify' ) ).toBe( 'center' );
		expect( getAlignmentClassName( 'wide' ) ).toBe( '' );
	} );

	it( 'maps between alignment and screen position', () => {
		expect( getScreenPositionFromAlignment( 'left' ) ).toBe(
			'bottom-left'
		);
		expect( getScreenPositionFromAlignment( 'right' ) ).toBe(
			'bottom-right'
		);
		expect( getAlignmentFromScreenPosition( 'bottom-right' ) ).toBe(
			'right'
		);
		expect( getAlignmentFromScreenPosition( 'nowhere' ) ).toBe( 'center' );
		expect( getAlignmentClassName( 'left' ) ).toBe( 'alignleft' );
	} );

	it( 'clamps absolute coordinates to 0-100', () => {
		expect( getAbsoluteCoordinate( 150, 50 ) ).toBe( 100 );
		expect( getAbsoluteCoordinate( -5, 50 ) ).toBe( 0 );
		expect( getAbsoluteCoordinate( '42.5', 50 ) ).toBe( 42.5 );
		expect( getAbsoluteCoordinate( 'abc', 85 ) ).toBe( 85 );
		expect( getAbsoluteCoordinate( undefined, 85 ) ).toBe( 85 );
	} );

	it( 'builds class names for each position mode', () => {
		expect( getPositionClassNames( 'flow', 'bottom-left', 'center' ) ).toBe(
			''
		);
		expect( getPositionClassNames( 'flow', undefined, 'right' ) ).toBe(
			'is-flow-align-right'
		);
		expect( getPositionClassNames( 'fixed', 'bottom-left' ) ).toBe(
			'is-position-fixed is-screen-position-bottom-left'
		);
		expect( getPositionClassNames( 'absolute', 'bottom-left' ) ).toBe(
			'is-position-absolute'
		);
	} );

	it( 'only sets coordinates in absolute mode', () => {
		expect( getPositionStyle( 'flow', 10, 20 ) ).toEqual( {} );
		expect( getPositionStyle( 'fixed', 10, 20 ) ).toEqual( {} );
		expect( getPositionStyle( 'absolute', 10, 200 ) ).toEqual( {
			'--scroll-indicator-x': '10%',
			'--scroll-indicator-y': '100%',
		} );
	} );
} );
