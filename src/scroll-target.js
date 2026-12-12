/**
 * Helpers for where a click on the indicator scrolls to.
 *
 * The saved markup only carries `data-scroll-target` and `data-scroll-offset`
 * when they differ from the default "next screen" behavior, so blocks saved
 * by earlier versions keep validating without a deprecation.
 */

export const SCROLL_TARGETS = [ 'viewport', 'next-block', 'anchor' ];

export const SCROLL_OFFSET_MAX = 500;

const SKIPPED_TAGS = [
	'SCRIPT',
	'STYLE',
	'TEMPLATE',
	'LINK',
	'META',
	'NOSCRIPT',
];

const FOCUSABLE_SELECTOR =
	'a[href], button, input, select, textarea, summary, [tabindex]';

export function getScrollTarget( scrollTarget ) {
	return SCROLL_TARGETS.includes( scrollTarget ) ? scrollTarget : 'viewport';
}

/**
 * Normalizes an HTML anchor the way the block editor's Advanced > HTML anchor
 * field does: no leading `#`, no whitespace.
 *
 * @param {string} anchor Raw anchor value.
 * @return {string} Anchor without `#` or whitespace.
 */
export function sanitizeAnchor( anchor ) {
	if ( typeof anchor !== 'string' ) {
		return '';
	}

	return anchor.replace( /[\s#]/g, '' );
}

export function getScrollOffset( offset ) {
	const value =
		typeof offset === 'number' ? offset : Number.parseFloat( offset );

	if ( ! Number.isFinite( value ) ) {
		return 0;
	}

	return Math.round( Math.min( SCROLL_OFFSET_MAX, Math.max( 0, value ) ) );
}

/**
 * Returns the `data-*` attributes to save on the button. Default behavior
 * returns an empty object so the saved markup stays unchanged.
 *
 * @param {Object} attributes              Block attributes.
 * @param {string} attributes.scrollTarget Where a click scrolls to.
 * @param {string} attributes.scrollAnchor HTML anchor for the `anchor` target.
 * @param {number} attributes.scrollOffset Pixels to stop above the target.
 * @return {Object} Data attributes for the button element.
 */
export function getScrollTargetDataAttributes( {
	scrollTarget,
	scrollAnchor,
	scrollOffset,
} = {} ) {
	const target = getScrollTarget( scrollTarget );
	let value;

	if ( target === 'next-block' ) {
		value = 'next-block';
	} else if ( target === 'anchor' ) {
		const anchor = sanitizeAnchor( scrollAnchor );
		value = anchor ? `#${ anchor }` : undefined;
	}

	if ( ! value ) {
		return {};
	}

	const offset = getScrollOffset( scrollOffset );

	return {
		'data-scroll-target': value,
		...( offset > 0 ? { 'data-scroll-offset': String( offset ) } : {} ),
	};
}

function isSkippedElement( element ) {
	return (
		SKIPPED_TAGS.includes( element.tagName ) ||
		element.hidden ||
		element.getAttribute( 'aria-hidden' ) === 'true'
	);
}

/**
 * Finds the block that comes after the indicator. Starting at the block
 * wrapper, it looks at the following siblings, then walks up one level at a
 * time. So an indicator at the bottom of a Cover scrolls to whatever follows
 * that Cover.
 *
 * @param {Element} element The indicator's block wrapper.
 * @return {Element|null} The next block, or null at the end of the page.
 */
export function findNextBlock( element ) {
	const root = element?.ownerDocument?.body;
	let current = element;

	while ( current && current !== root ) {
		let sibling = current.nextElementSibling;

		while ( sibling ) {
			if ( ! isSkippedElement( sibling ) ) {
				return sibling;
			}
			sibling = sibling.nextElementSibling;
		}

		current = current.parentElement;
	}

	return null;
}

/**
 * Resolves the element a saved indicator scrolls to.
 *
 * @param {Element} indicator The indicator button.
 * @return {Element|null} The target, or null to scroll one screen.
 */
export function resolveScrollTarget( indicator ) {
	const value = indicator.getAttribute( 'data-scroll-target' );

	if ( ! value ) {
		return null;
	}

	if ( value === 'next-block' ) {
		const wrapper =
			indicator.closest(
				'.wp-block-scroll-indicator-scroll-indicator'
			) || indicator;

		return findNextBlock( wrapper );
	}

	if ( value.charAt( 0 ) === '#' ) {
		const anchor = sanitizeAnchor( value );

		return anchor ? indicator.ownerDocument.getElementById( anchor ) : null;
	}

	return null;
}

/**
 * Moves keyboard focus to the target without scrolling, so keyboard and
 * screen reader users continue from where the page scrolled to.
 *
 * @param {Element} target Element scrolled to.
 */
export function focusScrollTarget( target ) {
	if ( typeof target.focus !== 'function' ) {
		return;
	}

	if ( ! target.matches( FOCUSABLE_SELECTOR ) ) {
		target.setAttribute( 'tabindex', '-1' );
		target.addEventListener(
			'blur',
			() => target.removeAttribute( 'tabindex' ),
			{ once: true }
		);
	}

	target.focus( { preventScroll: true } );
}
