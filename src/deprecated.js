import { useBlockProps } from '@wordpress/block-editor';
import { IconRenderer, SIZE_MAP } from './icons';
import { getFlowAlignment } from './position';

/**
 * Block markup saved by version 1.0.0 (GitHub-only release).
 *
 * 1.0.0 wrapped the icon in a `div` with `role="presentation"`, stored a
 * `hideAfterScrolling` flag in the markup, used core block alignment support,
 * and supported a font size. 1.0.1 switched to a `button` element, added the
 * positioning attributes and dropped typography support.
 */
const v1 = {
	attributes: {
		iconType: {
			type: 'string',
			default: 'mouse',
		},
		iconSize: {
			type: 'string',
			default: 'M',
		},
		customSizeValue: {
			type: 'string',
			default: '24px',
		},
		hideAfterScrolling: {
			type: 'boolean',
			default: false,
		},
		showText: {
			type: 'boolean',
			default: true,
		},
		customText: {
			type: 'string',
			default: 'Scroll down',
		},
	},
	supports: {
		html: false,
		align: [ 'left', 'center', 'right' ],
		color: { text: true, background: false },
		typography: { fontSize: true },
		spacing: { margin: true, padding: true },
	},
	migrate( attributes ) {
		const { align, fontSize, style, ...rest } = attributes;
		const nextAttributes = { ...rest, hideAfterScrolling: true };

		// Font size support was removed in 1.0.1, so drop it from the
		// migrated block rather than carry an unsupported attribute.
		if ( style ) {
			const { typography, ...otherStyles } = style;

			if ( Object.keys( otherStyles ).length > 0 ) {
				nextAttributes.style = otherStyles;
			}
		}

		if ( [ 'left', 'center', 'right' ].includes( align ) ) {
			nextAttributes.align = align;
			nextAttributes.flowAlign = getFlowAlignment( align );
		}

		return nextAttributes;
	},
	save( { attributes } ) {
		const {
			iconType = 'mouse',
			iconSize = 'M',
			customSizeValue = '24px',
			hideAfterScrolling = false,
			showText = true,
			customText = 'Scroll down',
		} = attributes;

		// 1.0.0 passed custom sizes through without validation.
		const sizeValue =
			iconSize === 'custom'
				? customSizeValue || '24px'
				: SIZE_MAP[ iconSize ] || '24px';

		const blockProps = useBlockProps.save( {
			style: {
				'--scroll-indicator-size': sizeValue,
			},
		} );

		return (
			<div { ...blockProps }>
				<div
					className={ `scroll-indicator icon-${ iconType }` }
					role="presentation"
					data-hide-after-scrolling={
						hideAfterScrolling ? 'true' : 'false'
					}
				>
					<IconRenderer iconType={ iconType } />
					{ showText && (
						<div className="scroll-text">
							{ customText || 'Scroll down' }
						</div>
					) }
				</div>
			</div>
		);
	},
};

export default [ v1 ];
