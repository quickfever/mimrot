<?php
/**
 * The template for displaying all pages
 *
 * @package Mimrot
 * @version 1.3.0
 */

get_header();
?>

<div class="article-layout-grid">

	<!-- Left Sidebar (Widgets) -->
	<?php get_sidebar( 'left' ); ?>

	<!-- Main Content Column -->
	<main id="primary" class="main-content-col">

		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
				<header class="entry-header">
					<h1 class="entry-title"><?php the_title(); ?></h1>
				</header>

				<details id="mobile-toc" class="mobile-toc">
					<summary class="mobile-toc-summary">
						<span><?php echo esc_html( get_theme_mod( 'mimrot_toc_title', __( 'ON THIS PAGE', 'mimrot' ) ) ); ?></span>
						<svg class="mobile-toc-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
					</summary>
					<ul id="mobile-toc-list" class="mobile-toc-list"></ul>
				</details>

				<div class="entry-content">
					<?php the_content(); ?>
				</div>
			</article>
			<?php
		endwhile;
		?>

	</main>

	<!-- Right Sidebar -->
	<?php get_sidebar( 'right' ); ?>

</div>

<?php
get_footer();
