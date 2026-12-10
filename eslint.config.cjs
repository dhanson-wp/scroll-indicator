const wpPlugin = require( '@wordpress/eslint-plugin' );
const jestPlugin = require( 'eslint-plugin-jest' );

module.exports = [
	{
		ignores: [
			'**/build/**',
			'**/compiled/**',
			'**/node_modules/**',
			'**/vendor/**',
		],
	},
	...wpPlugin.configs.recommended,
	{
		settings: {
			// Provided by WordPress at runtime as script dependencies, so they
			// are not installed and must not be bundled.
			'import/core-modules': [
				'@wordpress/block-editor',
				'@wordpress/components',
				'@wordpress/data',
				'@wordpress/element',
				'@wordpress/i18n',
			],
		},
		languageOptions: {
			parserOptions: {
				requireConfigFile: false,
				babelOptions: {
					presets: [
						require.resolve( '@wordpress/babel-preset-default' ),
					],
				},
			},
		},
	},
	{
		...jestPlugin.configs[ 'flat/recommended' ],
		files: [ 'tests/js/**/*.js' ],
	},
];
