/**
 * Reads `pressship verify --json` output, prints each finding as a GitHub
 * Actions annotation, and fails when there are errors.
 *
 * Pressship reports setup problems (for example, when it cannot download
 * WordPress or Plugin Check) as warnings and still passes, so treat those as
 * failures here. Otherwise CI would go green without running Plugin Check.
 */
import { readFileSync } from 'node:fs';

const file = process.argv[ 2 ];
const raw = readFileSync( file, 'utf8' );
const start = raw.indexOf( '{' );

if ( start === -1 ) {
	console.error( 'No JSON found in Pressship output:\n' + raw );
	process.exit( 1 );
}

const report = JSON.parse( raw.slice( start ) );
const validation = report.validation ?? {};

if ( validation.skipped ) {
	console.error( '::error::Pressship skipped validation.' );
	process.exit( 1 );
}

const setupCodes = new Set( [
	'plugin_check.managed_setup_failed',
	'plugin_check.wp_cli_missing',
	'plugin_check.wordpress_path_missing',
	'plugin_check.command_missing',
	'plugin_check.unparsed_output',
	'plugin_check.invalid_json',
] );

const findings = [
	...( validation.readmeFindings ?? [] ).map( ( f ) => ( {
		...f,
		source: 'Readme',
	} ) ),
	...( validation.pluginCheckFindings ?? [] ).map( ( f ) => ( {
		...f,
		source: 'Plugin Check',
	} ) ),
];

let failed = ! report.ok;

for ( const finding of findings ) {
	const isSetupProblem = setupCodes.has( finding.code );
	const level =
		finding.severity === 'error' || isSetupProblem ? 'error' : 'warning';

	if ( level === 'error' ) {
		failed = true;
	}

	const location = [
		finding.file ? `file=${ finding.file }` : '',
		finding.line ? `line=${ finding.line }` : '',
		finding.column ? `col=${ finding.column }` : '',
		`title=${ finding.source }: ${ finding.code ?? 'finding' }`,
	]
		.filter( Boolean )
		.join( ',' );
	const message = String( finding.message ?? '' ).replace( /\r?\n/g, '%0A' );

	console.log( `::${ level } ${ location }::${ message }` );
}

console.log(
	`${ findings.length } finding(s). ${ failed ? 'Failing.' : 'Passing.' }`
);
process.exit( failed ? 1 : 0 );
