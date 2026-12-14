<?php
/**
 * Collapsible & Linkable Section Headings (H2-H4)
 *
 * Scoped strictly to singular post and page content without modifying raw post HTML.
 *
 * @package Mimrot
 * @version 1.3.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Enqueue heading-fold assets exclusively on singular posts and pages.
 */
function mimrot_hf_enqueue_assets() {
	if ( ! is_singular( array( 'post', 'page' ) ) ) {
		return;
	}

	$version = defined( 'MIMROT_VERSION' ) ? MIMROT_VERSION : '1.3.0';

	wp_enqueue_style(
		'mimrot-heading-fold',
		get_template_directory_uri() . '/assets/css/heading-fold.css',
		array( 'mimrot-style' ),
		$version
	);

	wp_enqueue_script(
		'mimrot-heading-fold',
		get_template_directory_uri() . '/assets/js/heading-fold.js',
		array(),
		$version,
		array(
			'in_footer' => true,
			'strategy'  => 'defer',
		)
	);
}
add_action( 'wp_enqueue_scripts', 'mimrot_hf_enqueue_assets' );

/**
 * Fallback defer attribute for WordPress versions prior to 6.3.
 *
 * @param string $tag    Script HTML tag.
 * @param string $handle Registered script handle.
 * @return string
 */
function mimrot_hf_defer_script_tag( $tag, $handle ) {
	if ( 'mimrot-heading-fold' !== $handle ) {
		return $tag;
	}
	if ( false === strpos( $tag, ' defer' ) ) {
		$tag = str_replace( ' src=', ' defer src=', $tag );
	}
	return $tag;
}
add_filter( 'script_loader_tag', 'mimrot_hf_defer_script_tag', 10, 2 );

/**
 * Wrap singular post/page main-query content in the progressive enhancement root.
 *
 * @param string $content Rendered post content.
 * @return string
 */
function mimrot_hf_wrap_content( $content ) {
	if ( is_admin() || is_feed() || ! is_singular( array( 'post', 'page' ) ) || ! in_the_loop() || ! is_main_query() ) {
		return $content;
	}

	if ( '' === trim( (string) $content ) ) {
		return $content;
	}

	$post_id   = get_the_ID();
	$permalink = $post_id ? get_permalink( $post_id ) : '';

	return sprintf(
		'<div class="hf-content" data-hf-root="1" data-hf-post-id="%s" data-hf-permalink="%s">%s</div>',
		esc_attr( (string) $post_id ),
		esc_url( (string) $permalink ),
		$content
	);
}
add_filter( 'the_content', 'mimrot_hf_wrap_content', 20 );
