import { useEffect } from '@wordpress/element';

const STYLE_ID = 'scroll-indicator-scroll-indicator-style';

/**
 * Copies the block's stylesheet into the editor canvas when it is missing.
 *
 * When someone installs the plugin from the block inserter, WordPress adds its
 * stylesheet to the admin page but not to the canvas iframe that is already
 * open, so the block stays unstyled until the editor is reloaded.
 *
 * @param {Document} canvas Document the block is rendered in.
 * @param {Document} admin  Document the editor itself runs in.
 */
export function addMissingCanvasStyles( canvas, admin = document ) {
	if (
		! canvas ||
		canvas === admin ||
		canvas.querySelector( `[id^="${ STYLE_ID }"]` )
	) {
		return;
	}

	const styles = admin.querySelectorAll(
		`link[id^="${ STYLE_ID }"], style[id^="${ STYLE_ID }"]`
	);

	styles.forEach( ( style ) =>
		canvas.head.appendChild( canvas.importNode( style, true ) )
	);
}

/**
 * Runs addMissingCanvasStyles() for the canvas an element is rendered in.
 *
 * @param {Object} ref Ref to an element inside the editor canvas.
 */
export function useCanvasStyles( ref ) {
	useEffect( () => {
		addMissingCanvasStyles( ref.current?.ownerDocument );
	}, [ ref ] );
}
