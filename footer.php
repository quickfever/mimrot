<?php
/**
 * The Footer Template
 *
 * @package Mimrot
 * @version 1.3.0
 */

?>

</div> <!-- /.tech-grid-wrapper -->

<!-- Site Footer -->
<footer id="colophon" class="site-footer">
	<div class="footer-container">

		<div class="footer-grid">
			<?php if ( is_active_sidebar( 'footer-sidebar' ) ) : ?>
				<?php dynamic_sidebar( 'footer-sidebar' ); ?>
			<?php else : ?>
				<?php
				mimrot_render_footer_col( 1, 'PRODUCTS', "Application Services | #\nAI & Workers | #\nZero Trust | #\nNetwork Services | #" );
				mimrot_render_footer_col( 2, 'RESOURCES', "Developer Docs | #\nAPI Reference | #\nSystem Status | #\nGitHub Repositories | #" );
				mimrot_render_footer_col( 3, 'COMPANY', "About Us | #\nCareers | #\nPress & News | #\nContact Sales | #" );
				?>
			<?php endif; ?>
		</div>

		<!-- Bottom Copyright Bar -->
		<div class="footer-bottom">
			<div class="footer-copyright">
				<?php
				$copyright_text = get_theme_mod( 'mimrot_footer_copyright', '' );
				if ( ! empty( $copyright_text ) ) {
					echo esc_html( $copyright_text );
				} else {
					$current_year = function_exists( 'wp_date' ) ? wp_date( 'Y' ) : gmdate( 'Y' );
					echo '&copy; ' . esc_html( $current_year ) . ' ' . esc_html( get_bloginfo( 'name' ) ) . '. ' . esc_html__( 'All rights reserved.', 'mimrot' );
				}
				?>
			</div>

			<nav class="footer-nav" aria-label="<?php esc_attr_e( 'Footer Navigation', 'mimrot' ); ?>">
				<?php
				if ( has_nav_menu( 'footer' ) ) {
					wp_nav_menu(
						array(
							'theme_location' => 'footer',
							'menu_class'     => 'footer-menu',
							'container'      => false,
							'depth'          => 1,
						)
					);
				} else {
					?>
					<ul class="footer-menu">
						<li><a href="<?php echo esc_url( get_privacy_policy_url() ? get_privacy_policy_url() : home_url( '/' ) ); ?>"><?php esc_html_e( 'Privacy Policy', 'mimrot' ); ?></a></li>
						<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'mimrot' ); ?></a></li>
					</ul>
					<?php
				}
				?>
			</nav>
		</div>

	</div>
</footer>

<!-- Copy Toast Feedback Notification -->
<div id="copy-toast" class="copy-toast" role="status" aria-live="polite">
	<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
	<span><?php esc_html_e( 'Article URL copied to clipboard!', 'mimrot' ); ?></span>
</div>

<!-- Search Modal Overlay -->
<div id="search-modal" class="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-modal-heading" aria-hidden="true">
	<div class="search-modal-box">
		<div class="search-modal-header">
			<h3 id="search-modal-heading" class="search-modal-title"><?php esc_html_e( 'Search Articles', 'mimrot' ); ?></h3>
			<button id="search-modal-close" type="button" class="icon-btn search-modal-close-btn" aria-label="<?php esc_attr_e( 'Close Search Modal', 'mimrot' ); ?>">&times;</button>
		</div>
		<?php get_search_form(); ?>
		<div class="search-modal-hint">
			<span><?php esc_html_e( 'Press Enter to search', 'mimrot' ); ?></span>
			<span><?php esc_html_e( 'Esc to close', 'mimrot' ); ?></span>
		</div>
	</div>
</div>

<!-- Mobile Navigation Drawer -->
<div id="mobile-nav-drawer" class="mobile-nav-drawer" role="dialog" aria-modal="true" aria-label="<?php esc_attr_e( 'Mobile Navigation', 'mimrot' ); ?>" aria-hidden="true">
	<div class="mobile-nav-panel">
		<div class="mobile-nav-header">
			<strong class="brand-logo"><?php echo esc_html( get_bloginfo( 'name' ) ); ?></strong>
			<button id="mobile-nav-close" type="button" class="icon-btn search-modal-close-btn" aria-label="<?php esc_attr_e( 'Close Navigation', 'mimrot' ); ?>">&times;</button>
		</div>

		<div>
			<h3 class="widget-title"><?php esc_html_e( 'NAVIGATION', 'mimrot' ); ?></h3>
			<?php
			if ( has_nav_menu( 'primary' ) ) {
				wp_nav_menu(
					array(
						'theme_location' => 'primary',
						'menu_class'     => 'mobile-nav-links',
						'container'      => false,
						'depth'          => 1,
					)
				);
			} else {
				?>
				<ul class="mobile-nav-links">
					<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'All Articles', 'mimrot' ); ?></a></li>
				</ul>
				<?php
			}
			?>
		</div>

		<div>
			<h3 class="widget-title"><?php esc_html_e( 'TOPICS', 'mimrot' ); ?></h3>
			<ul class="mobile-nav-links">
				<?php
				$drawer_cats = get_categories( array( 'number' => 8 ) );
				foreach ( $drawer_cats as $drawer_cat ) {
					echo '<li><a href="' . esc_url( get_category_link( $drawer_cat->term_id ) ) . '">' . esc_html( $drawer_cat->name ) . ' (' . absint( $drawer_cat->count ) . ')</a></li>';
				}
				?>
			</ul>
		</div>
	</div>
</div>

<?php wp_footer(); ?>
</body>
</html>
