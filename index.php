<?php
/**
 * Main Template File (Blog Index & Fallback Listing)
 *
 * @package Mimrot
 * @version 1.2.1
 */

get_header();
?>

<div class="article-layout-grid">

	<!-- Left Sidebar (Widgets) -->
	<?php get_sidebar( 'left' ); ?>

	<!-- Main Content Column -->
	<main id="primary" class="main-content-col">
		
		<header class="archive-header">
			<h1 class="entry-title archive-title"><?php esc_html_e( 'Latest Engineering & AI Insights', 'mimrot' ); ?></h1>
			<p class="archive-description">
				<?php esc_html_e( 'Deep dives, architectural breakdowns, and announcements from our technical teams.', 'mimrot' ); ?>
			</p>
		</header>

		<?php if ( have_posts() ) : ?>

			<div class="posts-list-grid">
				<?php
				while ( have_posts() ) :
					the_post();
					get_template_part( 'template-parts/content', 'card' );
				endwhile;
				?>
			</div>

			<div class="pagination-wrapper">
				<?php
				the_posts_pagination(
					array(
						'mid_size'  => 2,
						'prev_text' => __( '&larr; Previous', 'mimrot' ),
						'next_text' => __( 'Next &rarr;', 'mimrot' ),
					)
				);
				?>
			</div>

		<?php else : ?>

			<p class="no-posts-found"><?php esc_html_e( 'No posts found.', 'mimrot' ); ?></p>

		<?php endif; ?>

	</main>

	<!-- Right Column: Subscribe Widget for Archive Symmetry -->
	<aside class="right-sidebar-col">
		<div class="subscribe-widget">
			<div class="toc-header"><?php esc_html_e( 'SUBSCRIBE TO UPDATES', 'mimrot' ); ?></div>
			<p class="subscribe-description"><?php esc_html_e( 'Get technical deep dives delivered straight to your inbox.', 'mimrot' ); ?></p>
			<form class="subscribe-form" action="#" method="post">
				<input type="email" class="subscribe-input" placeholder="<?php esc_attr_e( 'you@company.com', 'mimrot' ); ?>" required />
				<button type="submit" class="btn-primary subscribe-btn"><?php esc_html_e( 'Subscribe', 'mimrot' ); ?></button>
			</form>

			<?php if ( get_theme_mod( 'mimrot_enable_google_source_btn', true ) ) : ?>
				<div class="google-source-wrapper">
					<a href="<?php echo esc_url( get_theme_mod( 'mimrot_google_source_url', 'https://news.google.com/' ) ); ?>" target="_blank" rel="noopener noreferrer" class="google-source-btn">
						<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
							<path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032 s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2 C6.721,2,2,6.721,2,12.545S6.721,23.09,12.545,23.09c6.305,0,10.455-4.433,10.455-10.636c0-0.785-0.084-1.425-0.211-2.215H12.545z"/>
						</svg>
						<span><?php esc_html_e( 'Add as preferred source on Google', 'mimrot' ); ?></span>
					</a>
				</div>
			<?php endif; ?>
		</div>
	</aside>

</div>

<?php
get_footer();
