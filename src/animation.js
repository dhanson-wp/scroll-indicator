/**
 * Helpers for the Animation panel.
 *
 * Each setting only adds a class to the block wrapper when it differs from
 * the default, so blocks saved by earlier versions keep the same markup.
 */

export const ANIMATION_STYLES = [
	'default',
	'bounce',
	'pulse',
	'fade',
	'none',
];

export const ANIMATION_SPEEDS = [ 'slow', 'normal', 'fast' ];

export const ANIMATION_REPEATS = [ 'forever', 'three' ];

function pick( value, allowed ) {
	return allowed.includes( value ) ? value : allowed[ 0 ];
}

export function getAnimationStyle( animationStyle ) {
	return pick( animationStyle, ANIMATION_STYLES );
}

export function getAnimationSpeed( animationSpeed ) {
	return ANIMATION_SPEEDS.includes( animationSpeed )
		? animationSpeed
		: 'normal';
}

export function getAnimationRepeat( animationRepeat ) {
	return pick( animationRepeat, ANIMATION_REPEATS );
}

/**
 * Returns the wrapper classes for the animation settings.
 *
 * @param {Object} attributes                 Block attributes.
 * @param {string} attributes.animationStyle  Default, bounce, pulse, fade or none.
 * @param {string} attributes.animationSpeed  Slow, normal or fast.
 * @param {string} attributes.animationRepeat Forever or three.
 * @return {string} Space-separated class names, empty for the defaults.
 */
export function getAnimationClassNames( {
	animationStyle,
	animationSpeed,
	animationRepeat,
} = {} ) {
	const style = getAnimationStyle( animationStyle );
	const classNames = [];

	if ( style !== 'default' ) {
		classNames.push( `is-animation-${ style }` );
	}

	// Speed and repeat mean nothing without motion.
	if ( style !== 'none' ) {
		const speed = getAnimationSpeed( animationSpeed );

		if ( speed !== 'normal' ) {
			classNames.push( `is-animation-speed-${ speed }` );
		}

		if ( getAnimationRepeat( animationRepeat ) === 'three' ) {
			classNames.push( 'is-animation-repeat-three' );
		}
	}

	return classNames.join( ' ' );
}
