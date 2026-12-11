<?php
/**
 * Plugin Name:       Scroll Indicator
 * Description:       An animated scroll indicator with multiple icon styles that encourages users to scroll down the page.
 * Version:           1.0.3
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

require_once __DIR__ . '/icons.php';
