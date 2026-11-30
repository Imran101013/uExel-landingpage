<?php
/**
 * Plugin Name:       uExel Homepage Assets
 * Description:       Loads the uExel homepage design system (CSS, motion JS, fonts, icon sprite, sticky header) on the front page. Built for Astra Free + Elementor Free. No settings, no database writes.
 * Version:           1.0.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            uExel
 * License:           GPL-2.0-or-later
 *
 * Files in this folder (uexel-home.css/js, icon-sprite.html, site-header.html, img/)
 * are generated from the static build by `node tools/extract-snippets.mjs`.
 * Edit index.html / assets/ in the repo, regenerate, then re-zip this folder.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Pages that get the uExel homepage treatment. Front page by default; add page
 * IDs or slugs with: add_filter( 'uexel_home_pages', fn() => array( 'landing' ) );
 */
function uexel_home_is_target() {
	$extra = apply_filters( 'uexel_home_pages', array() );
	return is_front_page() || ( $extra && is_page( $extra ) );
}

/** Replace the static build's relative image paths with this plugin's img/ URL. */
function uexel_home_fix_paths( $html ) {
	return str_replace( 'assets/img/', plugin_dir_url( __FILE__ ) . 'img/', $html );
}

function uexel_home_read( $file ) {
	$path = plugin_dir_path( __FILE__ ) . $file;
	return is_readable( $path ) ? uexel_home_fix_paths( file_get_contents( $path ) ) : '';
}

/* Body class used by the stylesheet's base rules. */
add_filter(
	'body_class',
	function ( $classes ) {
		if ( uexel_home_is_target() ) {
			$classes[] = 'ux-page';
		}
		return $classes;
	}
);

/* Motion gate: hidden "before reveal" states apply only when JS runs and the
   visitor allows motion; fails open after 2.5 s if the main script never loads. */
add_action(
	'wp_head',
	function () {
		if ( ! uexel_home_is_target() ) {
			return;
		}
		echo "<script>document.documentElement.classList.add('ux-js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('ux-motion');}setTimeout(function(){if(!window.uxReady){document.documentElement.classList.remove('ux-motion');}},2500);</script>\n";
	},
	1
);

add_filter(
	'wp_resource_hints',
	function ( $urls, $relation ) {
		if ( 'preconnect' === $relation && uexel_home_is_target() ) {
			$urls[] = 'https://fonts.googleapis.com';
			$urls[] = array( 'href' => 'https://fonts.gstatic.com', 'crossorigin' );
		}
		return $urls;
	},
	10,
	2
);

add_action(
	'wp_enqueue_scripts',
	function () {
		if ( ! uexel_home_is_target() ) {
			return;
		}
		$url  = plugin_dir_url( __FILE__ );
		$path = plugin_dir_path( __FILE__ );
		// Load after Elementor's frontend CSS so equal-specificity rules resolve in our favour.
		$deps = array();
		if ( wp_style_is( 'elementor-frontend', 'registered' ) ) {
			$deps[] = 'elementor-frontend';
		}
		if ( apply_filters( 'uexel_home_load_google_fonts', true ) ) {
			wp_enqueue_style( 'uexel-fonts', 'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Poppins:wght@400;500;600&display=swap', array(), null );
			$deps[] = 'uexel-fonts';
		}
		wp_enqueue_style( 'uexel-home', $url . 'uexel-home.css', $deps, (string) filemtime( $path . 'uexel-home.css' ) );
		wp_enqueue_script( 'uexel-home', $url . 'uexel-home.js', array(), (string) filemtime( $path . 'uexel-home.js' ), array( 'in_footer' => true, 'strategy' => 'defer' ) );
	},
	30
);

/* Icon sprite + sticky header, directly inside <body> (Astra supports wp_body_open).
   Disable Astra's own header for this page: Edit page → Astra Settings → Disable Primary Header. */
add_action(
	'wp_body_open',
	function () {
		if ( ! uexel_home_is_target() ) {
			return;
		}
		echo uexel_home_read( 'icon-sprite.html' ); // phpcs:ignore WordPress.Security.EscapeOutput -- static, plugin-bundled markup.
		if ( apply_filters( 'uexel_home_print_header', true ) ) {
			echo uexel_home_read( 'site-header.html' ); // phpcs:ignore WordPress.Security.EscapeOutput -- static, plugin-bundled markup.
		}
	},
	5
);
