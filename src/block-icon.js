/**
 * The plugin's app icon (brand/logo.svg) with a tighter crop so it reads at
 * 24px, shown in the block inserter, List View, and block toolbar.
 */
export const blockIcon = (
	<svg
		viewBox="36 34 440 440"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
		focusable="false"
	>
		<rect x="36" y="34" width="440" height="440" rx="96" fill="#0B0D0E" />
		<g fill="#FF7A45">
			<circle cx="256" cy="104" r="18" opacity="0.3" />
			<circle cx="256" cy="164" r="22" opacity="0.55" />
			<circle cx="256" cy="232" r="26" opacity="0.85" />
		</g>
		<path
			d="M146 300 256 404 366 300"
			fill="none"
			stroke="#FF7A45"
			strokeWidth="40"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);
