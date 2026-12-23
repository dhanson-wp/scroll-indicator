import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	BlockControls,
	BlockAlignmentToolbar,
} from '@wordpress/block-editor';
import { useRef } from '@wordpress/element';
import {
	desktop,
	dragHandle,
	moveTo,
	positionCenter,
	positionLeft,
	positionRight,
} from '@wordpress/icons';
import {
	PanelBody,
	SelectControl,
	TextControl,
	ToggleControl,
	RangeControl,
	ToolbarButton,
	ToolbarGroup,
	// ToggleGroupControl is the documented replacement for ButtonGroup and is
	// used throughout core, but is still only exported with this prefix.
	/* eslint-disable @wordpress/no-unsafe-wp-apis */
	__experimentalToggleGroupControl as ToggleGroupControl,
	__experimentalToggleGroupControlOption as ToggleGroupControlOption,
	__experimentalToggleGroupControlOptionIcon as ToggleGroupControlOptionIcon,
	/* eslint-enable @wordpress/no-unsafe-wp-apis */
} from '@wordpress/components';
import { useDispatch, useSelect } from '@wordpress/data';

import './editor.scss';
import { useCanvasStyles } from './canvas-styles';
import {
	ICON_COMPONENTS,
	IconRenderer,
	getIconType,
	getSizeValue,
} from './icons';
import {
	getPositionClassNames,
	getPositionMode,
	getPositionStyle,
	getAbsoluteCoordinate,
	getFlowAlignment,
	getScreenPosition,
	getAlignmentFromScreenPosition,
	getScreenPositionFromAlignment,
	getAlignmentClassName,
} from './position';
import {
	getAnimationClassNames,
	getAnimationRepeat,
	getAnimationSpeed,
	getAnimationStyle,
} from './animation';
import {
	SCROLL_OFFSET_MAX,
	getScrollOffset,
	getScrollTarget,
	sanitizeAnchor,
} from './scroll-target';

const ICON_OPTIONS = [
	{ value: 'mouse', label: __( 'Mouse', 'scroll-indicator' ) },
	{ value: 'arrow-down', label: __( 'Arrow', 'scroll-indicator' ) },
	{
		value: 'chevron-bounce',
		label: __( 'Chevron', 'scroll-indicator' ),
	},
	{ value: 'scroll-dots', label: __( 'Dots', 'scroll-indicator' ) },
	{ value: 'hand-point', label: __( 'Hand', 'scroll-indicator' ) },
	{
		value: 'arrow-circle',
		label: __( 'Arrow in circle', 'scroll-indicator' ),
	},
	{
		value: 'chevron-cascade',
		label: __( 'Cascading chevrons', 'scroll-indicator' ),
	},
	{ value: 'swipe-up', label: __( 'Swipe up', 'scroll-indicator' ) },
	{ value: 'line-dot', label: __( 'Line and dot', 'scroll-indicator' ) },
];

// ToggleGroupControlOptionIcon renders `icon` through the Icon component, so
// each preview needs a stable component reference.
const ICON_PREVIEWS = Object.fromEntries(
	ICON_OPTIONS.map( ( { value } ) => {
		const IconComponent = ICON_COMPONENTS[ value ];
		const IconPreview = () => (
			<span className={ `scroll-indicator-icon-preview icon-${ value }` }>
				<IconComponent />
			</span>
		);

		return [ value, IconPreview ];
	} )
);

const ICON_SIZE_OPTIONS = [
	{ value: 'S', label: __( 'Small', 'scroll-indicator' ), text: 'S' },
	{ value: 'M', label: __( 'Medium', 'scroll-indicator' ), text: 'M' },
	{ value: 'L', label: __( 'Large', 'scroll-indicator' ), text: 'L' },
	{ value: 'XL', label: __( 'Extra Large', 'scroll-indicator' ), text: 'XL' },
	{
		value: 'custom',
		label: __( 'Custom', 'scroll-indicator' ),
		text: __( 'Custom', 'scroll-indicator' ),
	},
];

const CUSTOM_SIZE_MIN = 12;
const CUSTOM_SIZE_MAX = 96;
const CUSTOM_SIZE_DEFAULT = 24;

const POSITION_MODE_OPTIONS = [
	{ value: 'flow', label: __( 'Flow', 'scroll-indicator' ) },
	{ value: 'fixed', label: __( 'Fixed', 'scroll-indicator' ) },
	{ value: 'absolute', label: __( 'Absolute', 'scroll-indicator' ) },
];

const FLOW_ALIGNMENT_OPTIONS = [
	{
		value: 'left',
		label: __( 'Align left', 'scroll-indicator' ),
		icon: positionLeft,
	},
	{
		value: 'center',
		label: __( 'Align center', 'scroll-indicator' ),
		icon: positionCenter,
	},
	{
		value: 'right',
		label: __( 'Align right', 'scroll-indicator' ),
		icon: positionRight,
	},
];

const SCREEN_POSITION_OPTIONS = [
	{
		value: 'bottom-left',
		label: __( 'Bottom left', 'scroll-indicator' ),
		icon: positionLeft,
	},
	{
		value: 'bottom-center',
		label: __( 'Bottom center', 'scroll-indicator' ),
		icon: positionCenter,
	},
	{
		value: 'bottom-right',
		label: __( 'Bottom right', 'scroll-indicator' ),
		icon: positionRight,
	},
];

const ANIMATION_STYLE_OPTIONS = [
	{ value: 'default', label: __( 'Icon default', 'scroll-indicator' ) },
	{ value: 'bounce', label: __( 'Bounce', 'scroll-indicator' ) },
	{ value: 'pulse', label: __( 'Pulse', 'scroll-indicator' ) },
	{ value: 'fade', label: __( 'Fade', 'scroll-indicator' ) },
	{ value: 'none', label: __( 'None', 'scroll-indicator' ) },
];

const ANIMATION_SPEED_OPTIONS = [
	{ value: 'slow', label: __( 'Slow', 'scroll-indicator' ) },
	{ value: 'normal', label: __( 'Normal', 'scroll-indicator' ) },
	{ value: 'fast', label: __( 'Fast', 'scroll-indicator' ) },
];

const SCROLL_TARGET_OPTIONS = [
	{ value: 'viewport', label: __( 'Next screen', 'scroll-indicator' ) },
	{ value: 'next-block', label: __( 'Next block', 'scroll-indicator' ) },
	{ value: 'anchor', label: __( 'Anchor', 'scroll-indicator' ) },
];

function collectAnchors( blocks, anchors = [] ) {
	blocks.forEach( ( block ) => {
		if ( block.attributes?.anchor ) {
			anchors.push( block.attributes.anchor );
		}
		collectAnchors( block.innerBlocks || [], anchors );
	} );

	return anchors;
}

function getAnchorHelp( anchor, hasAnchor ) {
	if ( ! anchor ) {
		return __(
			'Enter the HTML anchor of the block to scroll to. Set one on any block under Advanced > HTML anchor.',
			'scroll-indicator'
		);
	}

	if ( ! hasAnchor ) {
		return __(
			'No block in this content uses that anchor yet. If it is not elsewhere on the page, the indicator scrolls one screen instead.',
			'scroll-indicator'
		);
	}

	return __( 'Scrolls to the block with this anchor.', 'scroll-indicator' );
}

export default function Edit( { attributes, setAttributes, clientId } ) {
	const {
		iconType = 'mouse',
		iconSize = 'M',
		customSizeValue = '24px',
		align,
		showText = true,
		customText = 'Scroll down',
		positionMode = 'flow',
		screenPosition = 'bottom-center',
		absoluteX = 50,
		absoluteY = 85,
		flowAlign = 'center',
		animationStyle = 'default',
		animationSpeed = 'normal',
		animationRepeat = 'forever',
		hideAfterScrolling = true,
		scrollTarget = 'viewport',
		scrollAnchor = '',
		scrollOffset = 0,
	} = attributes;

	const normalizedAnimationStyle = getAnimationStyle( animationStyle );

	const normalizedScrollTarget = getScrollTarget( scrollTarget );
	const normalizedScrollAnchor = sanitizeAnchor( scrollAnchor );
	const hasMatchingAnchor = useSelect(
		( select ) => {
			if (
				normalizedScrollTarget !== 'anchor' ||
				! normalizedScrollAnchor
			) {
				return false;
			}

			return collectAnchors(
				select( 'core/block-editor' ).getBlocks()
			).includes( normalizedScrollAnchor );
		},
		[ normalizedScrollTarget, normalizedScrollAnchor ]
	);

	const blockRef = useRef();
	useCanvasStyles( blockRef );
	const { selectBlock } = useDispatch( 'core/block-editor' );
	const normalizedIconType = getIconType( iconType );
	const sizeValue = getSizeValue( iconSize, customSizeValue );
	const normalizedPositionMode = getPositionMode( positionMode );
	const hasCoreAlignment = [ 'left', 'center', 'right' ].includes( align );
	const normalizedScreenPosition = hasCoreAlignment
		? getScreenPositionFromAlignment( align )
		: getScreenPosition( screenPosition );
	const normalizedAbsoluteX = getAbsoluteCoordinate( absoluteX, 50 );
	const normalizedAbsoluteY = getAbsoluteCoordinate( absoluteY, 85 );
	const normalizedFlowAlign = getFlowAlignment(
		hasCoreAlignment ? align : flowAlign
	);
	const toolbarAlignment = hasCoreAlignment ? align : normalizedFlowAlign;
	const customSizeNumber = getCustomSizeNumber( customSizeValue );

	function getCustomSizeNumber( value ) {
		const numericValue =
			typeof value === 'number' ? value : Number.parseFloat( value );

		if ( ! Number.isFinite( numericValue ) ) {
			return CUSTOM_SIZE_DEFAULT;
		}

		return Math.min(
			CUSTOM_SIZE_MAX,
			Math.max( CUSTOM_SIZE_MIN, numericValue )
		);
	}

	function setIconSize( nextIconSize ) {
		const nextAttributes = {
			iconSize: nextIconSize,
		};

		if ( nextIconSize === 'custom' ) {
			nextAttributes.customSizeValue = `${ customSizeNumber }px`;
		}

		setAttributes( nextAttributes );
	}

	function setAlignment( nextAlignment ) {
		const alignment = getFlowAlignment( nextAlignment || 'center' );

		if ( normalizedPositionMode === 'fixed' ) {
			setAttributes( {
				align: alignment,
				screenPosition: getScreenPositionFromAlignment( alignment ),
			} );
			return;
		}

		setAttributes( {
			align: alignment,
			flowAlign: alignment,
		} );
	}

	function updateAbsolutePosition( event ) {
		const wrapper = blockRef.current;
		const canvas =
			wrapper?.closest( '.wp-block-cover' ) || wrapper?.parentElement;

		if ( ! canvas ) {
			return;
		}

		const canvasRect = canvas.getBoundingClientRect();

		if ( canvasRect.width === 0 || canvasRect.height === 0 ) {
			return;
		}

		setAttributes( {
			absoluteX: getAbsoluteCoordinate(
				( ( event.clientX - canvasRect.left ) / canvasRect.width ) *
					100,
				50
			),
			absoluteY: getAbsoluteCoordinate(
				( ( event.clientY - canvasRect.top ) / canvasRect.height ) *
					100,
				85
			),
		} );
	}

	function startAbsoluteDrag( event ) {
		if ( normalizedPositionMode !== 'absolute' || event.button !== 0 ) {
			return;
		}

		event.preventDefault();
		event.stopPropagation();
		selectBlock( clientId );
		updateAbsolutePosition( event );

		const ownerDocument = event.currentTarget.ownerDocument;
		const handlePointerMove = ( moveEvent ) => {
			updateAbsolutePosition( moveEvent );
		};
		const handlePointerUp = () => {
			ownerDocument.removeEventListener(
				'pointermove',
				handlePointerMove
			);
			ownerDocument.removeEventListener( 'pointerup', handlePointerUp );
		};

		ownerDocument.addEventListener( 'pointermove', handlePointerMove );
		ownerDocument.addEventListener( 'pointerup', handlePointerUp );
	}

	const blockProps = useBlockProps( {
		ref: blockRef,
		className: [
			getPositionClassNames(
				normalizedPositionMode,
				normalizedScreenPosition,
				normalizedFlowAlign
			),
			getAlignmentClassName( align ),
			getAnimationClassNames( attributes ),
		]
			.filter( Boolean )
			.join( ' ' ),
		style: {
			'--scroll-indicator-size': sizeValue,
			...getPositionStyle(
				normalizedPositionMode,
				normalizedAbsoluteX,
				normalizedAbsoluteY
			),
		},
	} );

	return (
		<>
			<BlockControls group="block">
				{ normalizedPositionMode === 'absolute' ? (
					<ToolbarGroup>
						<ToolbarButton
							icon={ moveTo }
							label={ __(
								'Drag on canvas to position',
								'scroll-indicator'
							) }
							onClick={ () => selectBlock( clientId ) }
						/>
					</ToolbarGroup>
				) : (
					<BlockAlignmentToolbar
						value={ toolbarAlignment }
						onChange={ setAlignment }
						controls={ [ 'left', 'center', 'right' ] }
					/>
				) }
			</BlockControls>
			<InspectorControls>
				<PanelBody
					title={ __( 'Settings', 'scroll-indicator' ) }
					initialOpen={ true }
				>
					<ToggleGroupControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						className="scroll-indicator-icon-picker"
						label={ __( 'Icon type', 'scroll-indicator' ) }
						value={ normalizedIconType }
						onChange={ ( value ) =>
							setAttributes( { iconType: value } )
						}
						isBlock
					>
						{ ICON_OPTIONS.map( ( option ) => (
							<ToggleGroupControlOptionIcon
								key={ option.value }
								value={ option.value }
								label={ option.label }
								icon={ ICON_PREVIEWS[ option.value ] }
							/>
						) ) }
					</ToggleGroupControl>
					<ToggleGroupControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						className="scroll-indicator-size-picker"
						label={ __( 'Icon size', 'scroll-indicator' ) }
						value={ iconSize }
						onChange={ setIconSize }
						isBlock
					>
						{ ICON_SIZE_OPTIONS.map( ( option ) => (
							<ToggleGroupControlOption
								key={ option.value }
								value={ option.value }
								label={ option.text }
								aria-label={ option.label }
								showTooltip
							/>
						) ) }
					</ToggleGroupControl>
					{ iconSize === 'custom' && (
						<RangeControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label={ __( 'Custom size', 'scroll-indicator' ) }
							value={ customSizeNumber }
							min={ CUSTOM_SIZE_MIN }
							max={ CUSTOM_SIZE_MAX }
							step={ 1 }
							renderTooltipContent={ ( value ) => `${ value }px` }
							onChange={ ( value ) =>
								setAttributes( {
									customSizeValue: `${
										value || CUSTOM_SIZE_DEFAULT
									}px`,
								} )
							}
						/>
					) }
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show text', 'scroll-indicator' ) }
						checked={ showText }
						onChange={ ( value ) =>
							setAttributes( { showText: value } )
						}
					/>
					{ showText && (
						<TextControl
							__next40pxDefaultSize
							label={ __( 'Text', 'scroll-indicator' ) }
							value={ customText }
							onChange={ ( value ) =>
								setAttributes( { customText: value } )
							}
							placeholder={ __(
								'Scroll down',
								'scroll-indicator'
							) }
						/>
					) }
				</PanelBody>
				<PanelBody
					title={ __( 'Position', 'scroll-indicator' ) }
					initialOpen={ false }
				>
					<ToggleGroupControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						className="scroll-indicator-position-picker"
						label={ __( 'Position mode', 'scroll-indicator' ) }
						value={ normalizedPositionMode }
						onChange={ ( value ) =>
							setAttributes( { positionMode: value } )
						}
						isBlock
					>
						{ POSITION_MODE_OPTIONS.map( ( option ) => (
							<ToggleGroupControlOption
								key={ option.value }
								value={ option.value }
								label={ option.label }
							/>
						) ) }
					</ToggleGroupControl>
					{ normalizedPositionMode === 'flow' && (
						<ToggleGroupControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							className="scroll-indicator-position-picker"
							label={ __( 'Alignment', 'scroll-indicator' ) }
							value={ normalizedFlowAlign }
							onChange={ ( value ) =>
								setAttributes( {
									flowAlign: value,
									align: value,
								} )
							}
							isBlock
						>
							{ FLOW_ALIGNMENT_OPTIONS.map( ( option ) => (
								<ToggleGroupControlOptionIcon
									key={ option.value }
									value={ option.value }
									label={ option.label }
									icon={ option.icon }
								/>
							) ) }
						</ToggleGroupControl>
					) }
					{ normalizedPositionMode === 'fixed' && (
						<ToggleGroupControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							className="scroll-indicator-position-picker"
							label={ __(
								'Screen position',
								'scroll-indicator'
							) }
							value={ normalizedScreenPosition }
							onChange={ ( value ) =>
								setAttributes( {
									screenPosition: value,
									align: getAlignmentFromScreenPosition(
										value
									),
								} )
							}
							isBlock
						>
							{ SCREEN_POSITION_OPTIONS.map( ( option ) => (
								<ToggleGroupControlOptionIcon
									key={ option.value }
									value={ option.value }
									label={ option.label }
									icon={ option.icon }
								/>
							) ) }
						</ToggleGroupControl>
					) }
					{ normalizedPositionMode === 'absolute' && (
						<div className="scroll-indicator-absolute-controls">
							<p>
								<span className="scroll-indicator-control-icon">
									{ dragHandle }
								</span>
								{ __(
									'Drag the indicator on the canvas, or fine-tune its position below.',
									'scroll-indicator'
								) }
							</p>
							<RangeControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								label={ __( 'Horizontal', 'scroll-indicator' ) }
								value={ normalizedAbsoluteX }
								min={ 0 }
								max={ 100 }
								onChange={ ( value ) =>
									setAttributes( { absoluteX: value } )
								}
							/>
							<RangeControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								label={ __( 'Vertical', 'scroll-indicator' ) }
								value={ normalizedAbsoluteY }
								min={ 0 }
								max={ 100 }
								onChange={ ( value ) =>
									setAttributes( { absoluteY: value } )
								}
							/>
						</div>
					) }
					{ normalizedPositionMode === 'fixed' && (
						<p className="scroll-indicator-position-note">
							<span className="scroll-indicator-control-icon">
								{ desktop }
							</span>
							{ __(
								"Fixed positioning pins the indicator to the visitor's screen.",
								'scroll-indicator'
							) }
						</p>
					) }
				</PanelBody>
				<PanelBody
					title={ __( 'Scroll behavior', 'scroll-indicator' ) }
					initialOpen={ false }
				>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Scroll to', 'scroll-indicator' ) }
						value={ normalizedScrollTarget }
						options={ SCROLL_TARGET_OPTIONS }
						onChange={ ( value ) =>
							setAttributes( { scrollTarget: value } )
						}
						help={
							normalizedScrollTarget === 'next-block'
								? __(
										'Scrolls to the block after this one, or after the section it sits in, such as a Cover.',
										'scroll-indicator'
									)
								: undefined
						}
					/>
					{ normalizedScrollTarget === 'anchor' && (
						<TextControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label={ __( 'HTML anchor', 'scroll-indicator' ) }
							value={ scrollAnchor }
							placeholder="features"
							onChange={ ( value ) =>
								setAttributes( {
									scrollAnchor: sanitizeAnchor( value ),
								} )
							}
							help={ getAnchorHelp(
								normalizedScrollAnchor,
								hasMatchingAnchor
							) }
						/>
					) }
					{ normalizedScrollTarget !== 'viewport' && (
						<RangeControl
							__next40pxDefaultSize
							__nextHasNoMarginBottom
							label={ __( 'Offset', 'scroll-indicator' ) }
							help={ __(
								'Stops this many pixels above the target, so a sticky header does not cover it.',
								'scroll-indicator'
							) }
							value={ getScrollOffset( scrollOffset ) }
							min={ 0 }
							max={ SCROLL_OFFSET_MAX }
							step={ 1 }
							renderTooltipContent={ ( value ) => `${ value }px` }
							onChange={ ( value ) =>
								setAttributes( {
									scrollOffset: getScrollOffset( value ),
								} )
							}
						/>
					) }
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Hide after scrolling',
							'scroll-indicator'
						) }
						help={ __(
							'Fades the indicator out once the visitor scrolls down, and back in at the top of the page.',
							'scroll-indicator'
						) }
						checked={ hideAfterScrolling !== false }
						onChange={ ( value ) =>
							setAttributes( { hideAfterScrolling: value } )
						}
					/>
				</PanelBody>
				<PanelBody
					title={ __( 'Animation', 'scroll-indicator' ) }
					initialOpen={ false }
				>
					<SelectControl
						__next40pxDefaultSize
						__nextHasNoMarginBottom
						label={ __( 'Style', 'scroll-indicator' ) }
						value={ normalizedAnimationStyle }
						options={ ANIMATION_STYLE_OPTIONS }
						onChange={ ( value ) =>
							setAttributes( { animationStyle: value } )
						}
						help={ __(
							'Visitors who ask their device to reduce motion never see the animation.',
							'scroll-indicator'
						) }
					/>
					{ normalizedAnimationStyle !== 'none' && (
						<>
							<ToggleGroupControl
								__next40pxDefaultSize
								__nextHasNoMarginBottom
								className="scroll-indicator-animation-speed-picker"
								label={ __( 'Speed', 'scroll-indicator' ) }
								value={ getAnimationSpeed( animationSpeed ) }
								onChange={ ( value ) =>
									setAttributes( { animationSpeed: value } )
								}
								isBlock
							>
								{ ANIMATION_SPEED_OPTIONS.map( ( option ) => (
									<ToggleGroupControlOption
										key={ option.value }
										value={ option.value }
										label={ option.label }
									/>
								) ) }
							</ToggleGroupControl>
							<ToggleControl
								__nextHasNoMarginBottom
								label={ __(
									'Repeat forever',
									'scroll-indicator'
								) }
								help={
									getAnimationRepeat( animationRepeat ) ===
									'three'
										? __(
												'Plays three times, then stops.',
												'scroll-indicator'
											)
										: __(
												'Keeps animating while the indicator is visible.',
												'scroll-indicator'
											)
								}
								checked={
									getAnimationRepeat( animationRepeat ) ===
									'forever'
								}
								onChange={ ( value ) =>
									setAttributes( {
										animationRepeat: value
											? 'forever'
											: 'three',
									} )
								}
							/>
						</>
					) }
				</PanelBody>
			</InspectorControls>
			<div { ...blockProps }>
				<div
					className={ `scroll-indicator icon-${ normalizedIconType }` }
					onPointerDown={ startAbsoluteDrag }
				>
					<IconRenderer iconType={ normalizedIconType } />
					{ showText && (
						<div className="scroll-text">
							{ customText ||
								__( 'Scroll down', 'scroll-indicator' ) }
						</div>
					) }
				</div>
			</div>
		</>
	);
}
