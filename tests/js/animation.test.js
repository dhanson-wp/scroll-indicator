/**
 * Internal dependencies
 */
import {
	getAnimationClassNames,
	getAnimationRepeat,
	getAnimationSpeed,
	getAnimationStyle,
} from '../../src/animation';

describe( 'animation helpers', () => {
	it( 'falls back to the defaults for unknown values', () => {
		expect( getAnimationStyle( 'spin' ) ).toBe( 'default' );
		expect( getAnimationSpeed( 'ludicrous' ) ).toBe( 'normal' );
		expect( getAnimationRepeat( 7 ) ).toBe( 'forever' );
	} );

	it( 'adds no classes for the default settings', () => {
		expect( getAnimationClassNames() ).toBe( '' );
		expect(
			getAnimationClassNames( {
				animationStyle: 'default',
				animationSpeed: 'normal',
				animationRepeat: 'forever',
			} )
		).toBe( '' );
	} );

	it( 'adds a class for each changed setting', () => {
		expect(
			getAnimationClassNames( {
				animationStyle: 'pulse',
				animationSpeed: 'fast',
				animationRepeat: 'three',
			} )
		).toBe(
			'is-animation-pulse is-animation-speed-fast is-animation-repeat-three'
		);
		expect( getAnimationClassNames( { animationSpeed: 'slow' } ) ).toBe(
			'is-animation-speed-slow'
		);
	} );

	it( 'ignores speed and repeat when the animation is off', () => {
		expect(
			getAnimationClassNames( {
				animationStyle: 'none',
				animationSpeed: 'fast',
				animationRepeat: 'three',
			} )
		).toBe( 'is-animation-none' );
	} );
} );
