module.exports = {
	preset: '@wordpress/jest-preset-default',
	testMatch: [ '<rootDir>/tests/js/**/*.test.js' ],
	// @wordpress/blocks pulls in ESM-only dependencies.
	transformIgnorePatterns: [ '/node_modules/(?!(uuid|marked)/)' ],
	transform: {
		'\\.[jt]sx?$': [
			'babel-jest',
			{ presets: [ '@wordpress/babel-preset-default' ] },
		],
	},
};
