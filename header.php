<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<link rel="profile" href="https://gmpg.org/xfn/11">
	<script>
		// Inline Theme Initializer to avoid Light/Dark FOUC
		(function() {
			try {
				const savedTheme = localStorage.getItem('mimrot_theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
				document.documentElement.setAttribute('data-theme', savedTheme);
			} catch (e) {
				document.documentElement.setAttribute('data-theme', 'light');
			}
		})();
	</script>
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php
if ( function_exists( 'wp_body_open' ) ) {
	wp_body_open();
}
?>

<div class="tech-grid-wrapper">

<!-- Site Header -->
<header id="masthead" class="site-header">
	<div class="header-container">

		<!-- Site Branding / Custom Logo Support -->
		<div class="site-branding">
			<?php
			if ( has_custom_logo() ) {
				the_custom_logo();
			} else {
				?>
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand-logo" rel="home">
					<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="currentColor">
						<path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z"/>
					</svg>
					<span><?php bloginfo( 'name' ); ?></span>
				</a>
				<?php
			}
			?>

			<?php if ( get_theme_mod( 'mimrot_enable_random_post_btn', true ) ) : ?>
				<a href="<?php echo esc_url( home_url( '/?random=1' ) ); ?>" class="random-post-btn" title="<?php esc_attr_e( 'Read Random Article', 'mimrot' ); ?>" aria-label="<?php esc_attr_e( 'Random Article', 'mimrot' ); ?>">
					<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<polyline points="16 3 21 3 21 8"></polyline>
						<line x1="4" y1="20" x2="21" y2="3"></line>
						<polyline points="21 16 21 21 16 21"></polyline>
						<line x1="15" y1="15" x2="21" y2="21"></line>
						<line x1="4" y1="4" x2="9" y2="9"></line>
					</svg>
					<span><?php esc_html_e( 'Random', 'mimrot' ); ?></span>
				</a>
			<?php endif; ?>
		</div>

		<!-- Primary Navigation Menu -->
		<nav class="primary-nav" aria-label="<?php esc_attr_e( 'Primary Menu', 'mimrot' ); ?>">
			<?php
			if ( has_nav_menu( 'primary' ) ) {
				wp_nav_menu(
					array(
						'theme_location' => 'primary',
						'menu_class'     => 'nav-menu',
						'container'      => false,
					)
				);
			} else {
				?>
				<ul class="nav-menu">
					<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'mimrot' ); ?></a></li>
					<?php
					$nav_cats = get_categories( array( 'number' => 3 ) );
					foreach ( $nav_cats as $nav_cat ) {
						echo '<li><a href="' . esc_url( get_category_link( $nav_cat->term_id ) ) . '">' . esc_html( $nav_cat->name ) . '</a></li>';
					}
					?>
				</ul>
				<?php
			}
			?>
		</nav>

		<!-- Action Controls -->
		<div class="header-actions">

			<!-- Category Selector Dropdown -->
			<div class="dropdown-pill">
				<select onchange="if(this.value) window.location.href=this.value;" class="tag-pill category-select" aria-label="<?php esc_attr_e( 'Select Category', 'mimrot' ); ?>">
					<option value=""><?php esc_html_e( 'All Categories', 'mimrot' ); ?></option>
					<?php
					$categories = get_categories();
					foreach ( $categories as $cat ) {
						$selected = is_category( $cat->term_id ) ? ' selected="selected"' : '';
						echo '<option value="' . esc_url( get_category_link( $cat->term_id ) ) . '"' . $selected . '>' . esc_html( $cat->name ) . '</option>'; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
					}
					?>
				</select>
			</div>

			<!-- Search Button -->
			<button id="search-modal-trigger" type="button" class="icon-btn" title="<?php esc_attr_e( 'Search Articles (Ctrl+K)', 'mimrot' ); ?>" aria-label="<?php esc_attr_e( 'Search', 'mimrot' ); ?>">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="11" cy="11" r="8"></circle>
					<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
				</svg>
			</button>

			<!-- Theme Dark/Light Mode Switcher -->
			<button id="theme-toggle-btn" type="button" class="icon-btn" title="<?php esc_attr_e( 'Toggle Theme Mode', 'mimrot' ); ?>" aria-label="<?php esc_attr_e( 'Toggle Dark/Light Mode', 'mimrot' ); ?>" aria-pressed="false">
				<svg class="sun-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
					<circle cx="12" cy="12" r="5"></circle>
					<line x1="12" y1="1" x2="12" y2="3"></line>
					<line x1="12" y1="21" x2="12" y2="23"></line>
					<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
					<line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
					<line x1="1" y1="12" x2="3" y2="12"></line>
					<line x1="21" y1="12" x2="23" y2="12"></line>
				</svg>
				<svg class="moon-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:none;">
					<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
				</svg>
			</button>

			<!-- Mobile Menu Button -->
			<button id="mobile-menu-trigger" type="button" class="icon-btn mobile-menu-btn" title="<?php esc_attr_e( 'Open Navigation', 'mimrot' ); ?>" aria-label="<?php esc_attr_e( 'Open Navigation Menu', 'mimrot' ); ?>" aria-expanded="false" aria-controls="mobile-nav-drawer">
				<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
					<line x1="3" y1="6" x2="21" y2="6"></line>
					<line x1="3" y1="12" x2="21" y2="12"></line>
					<line x1="3" y1="18" x2="21" y2="18"></line>
				</svg>
			</button>

			<!-- Action Button -->
			<?php
			$header_btn_text = get_theme_mod( 'mimrot_header_button_text', __( 'Login', 'mimrot' ) );
			$header_btn_url  = get_theme_mod( 'mimrot_header_button_url', '' );
			if ( empty( $header_btn_url ) ) {
				$header_btn_url = wp_login_url();
			}
			?>
			<a href="<?php echo esc_url( $header_btn_url ); ?>" class="btn-primary"><?php echo esc_html( $header_btn_text ); ?></a>
		</div>

	</div>
	<?php if ( is_singular() ) : ?>
		<div class="reading-progress-track" aria-hidden="true">
			<div id="reading-progress-bar" class="reading-progress-bar"></div>
		</div>
	<?php endif; ?>
</header>
