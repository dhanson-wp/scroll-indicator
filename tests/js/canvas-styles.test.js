import { addMissingCanvasStyles } from '../../src/canvas-styles';

const LINK =
	'<link rel="stylesheet" id="scroll-indicator-scroll-indicator-style-css" href="https://example.com/style-index.css">';

function createDocument( head = '' ) {
	const doc = document.implementation.createHTMLDocument( '' );
	doc.head.innerHTML = head;
	return doc;
}

describe( 'addMissingCanvasStyles', () => {
	it( 'copies the stylesheet into a canvas that does not have it', () => {
		const canvas = createDocument();
		const admin = createDocument( LINK );

		addMissingCanvasStyles( canvas, admin );
		addMissingCanvasStyles( canvas, admin );

		const links = canvas.querySelectorAll( 'link' );
		expect( links ).toHaveLength( 1 );
		expect( links[ 0 ].href ).toBe( 'https://example.com/style-index.css' );
		expect( admin.querySelectorAll( 'link' ) ).toHaveLength( 1 );
	} );

	it( 'leaves a canvas that already has the styles alone', () => {
		const canvas = createDocument(
			'<style id="scroll-indicator-scroll-indicator-style-inline-css"></style>'
		);

		addMissingCanvasStyles( canvas, createDocument( LINK ) );

		expect( canvas.querySelector( 'link' ) ).toBeNull();
	} );

	it( 'does nothing when the editor has no iframe', () => {
		const admin = createDocument( LINK );

		addMissingCanvasStyles( admin, admin );

		expect( admin.querySelectorAll( 'link' ) ).toHaveLength( 1 );
	} );
} );
