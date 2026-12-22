<?php
/**
 * Plugin Name:       Scroll Indicator
 * Plugin URI:        https://scrollindicator.space.fast/
 * Description:       An animated scroll indicator with multiple icon styles that encourages users to scroll down the page.
 * Version:           1.1.0
 * Requires at least: 6.6
 * Requires PHP:      7.4
 * Author:            Derek Hanson
 * License:           GPLv2 or later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       scroll-indicator
 *
 * @package ScrollIndicator
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'scroll_indicator_init' ) ) {
	/**
	 * Registers the Scroll Indicator block.
	 */
	function scroll_indicator_init() {
		register_block_type( __DIR__ . '/compiled/' );
	}
}
add_action( 'init', 'scroll_indicator_init' );

if ( ! function_exists( 'scroll_indicator_plugin_row_meta' ) ) {
	/**
	 * Adds demo and review links to the plugin's row on the Plugins screen.
	 *
	 * @param string[] $links Plugin row meta links.
	 * @param string   $file  Plugin basename of the current row.
	 * @return string[]
	 */
	function scroll_indicator_plugin_row_meta( $links, $file ) {
		if ( plugin_basename( __FILE__ ) !== $file ) {
			return $links;
		}

		$links[] = sprintf(
			'<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>',
			esc_url( 'https://wordpress.org/plugins/scroll-indicator/?preview=1' ),
			esc_html__( 'Live demo', 'scroll-indicator' )
		);
		$links[] = sprintf(
			'<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>',
			esc_url( 'https://wordpress.org/support/plugin/scroll-indicator/reviews/#new-post' ),
			esc_html__( 'Rate Scroll Indicator', 'scroll-indicator' )
		);

		return $links;
	}
}
add_filter( 'plugin_row_meta', 'scroll_indicator_plugin_row_meta', 10, 2 );

require_once __DIR__ . '/icons.php';
