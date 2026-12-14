<?php
/**
 * Template part for displaying single post content
 *
 * @package Mimrot
 * @version 1.3.0
 */

?>

<article id="post-<?php the_ID(); ?>" <?php post_class( 'single-article-entry' ); ?>>

	<!-- Entry Header -->
	<header class="entry-header">

		<!-- Publication Date -->
		<time class="post-date-stamp" datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>">
			<?php echo esc_html( strtoupper( get_the_date( 'F j, Y' ) ) ); ?>
		</time>

		<!-- Main Title -->
		<h1 class="entry-title"><?php the_title(); ?></h1>

		<!-- Author & Meta Bar -->
		<div class="author-meta-bar">
			<div class="author-info">
				<div class="author-avatars">
					<?php
					echo get_avatar(
						get_the_author_meta( 'ID' ),
						36,
						'',
						get_the_author(),
						array( 'class' => 'author-avatar' )
					);
					?>
				</div>
				<div class="author-names">
					<?php the_author(); ?>
				</div>
			</div>

			<div class="reading-meta-tools">
				<span class="tool-item">
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
					<?php echo esc_html( mimrot_estimated_reading_time( get_the_ID() ) ); ?>
				</span>
				<button type="button" class="tool-item copy-url-btn" onclick="MimrotMain.copyCurrentUrl(this)">
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
					<?php esc_html_e( 'COPY URL', 'mimrot' ); ?>
				</button>
			</div>
		</div>

	</header>

	<?php if ( has_post_thumbnail() ) : ?>
		<div class="post-featured-image">
			<?php the_post_thumbnail( 'full' ); ?>
		</div>
	<?php endif; ?>

	<!-- Mobile & Tablet Collapsible Table of Contents (shown <= 1200px) -->
	<details id="mobile-toc" class="mobile-toc">
		<summary class="mobile-toc-summary">
			<span><?php echo esc_html( get_theme_mod( 'mimrot_toc_title', __( 'ON THIS PAGE', 'mimrot' ) ) ); ?></span>
			<svg class="mobile-toc-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
		</summary>
		<ul id="mobile-toc-list" class="mobile-toc-list"></ul>
	</details>

	<!-- Entry Body Content -->
	<div class="entry-content">
		<?php
		the_content();

		wp_link_pages(
			array(
				'before' => '<div class="page-links">' . esc_html__( 'Pages:', 'mimrot' ),
				'after'  => '</div>',
			)
		);
		?>
	</div>

	<!-- Entry Footer -->
	<footer class="entry-footer">
		<?php mimrot_post_tags_pills( get_the_ID() ); ?>
	</footer>

</article>
