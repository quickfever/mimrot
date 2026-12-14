<?php
/**
 * Template part for displaying posts in card layout
 *
 * @package Mimrot
 * @version 1.3.0
 */

$is_featured = ! empty( $args['featured'] );
$card_class  = $is_featured ? 'post-card post-card--featured' : 'post-card';
$post_cats   = get_the_category();
?>

<article id="post-<?php the_ID(); ?>" <?php post_class( $card_class ); ?>>

	<?php if ( has_post_thumbnail() ) : ?>
		<a href="<?php the_permalink(); ?>" class="post-card-image">
			<?php the_post_thumbnail( 'full' ); ?>
		</a>
	<?php endif; ?>

	<div class="post-card-body">

		<div class="post-card-top-row">
			<div class="post-card-meta">
				<?php if ( $is_featured ) : ?>
					<span class="featured-badge"><?php esc_html_e( 'LATEST', 'mimrot' ); ?></span>
				<?php endif; ?>
				<span><?php echo esc_html( get_the_date( 'M j, Y' ) ); ?> &bull; <?php echo esc_html( mimrot_estimated_reading_time( get_the_ID() ) ); ?></span>
			</div>

			<?php if ( ! empty( $post_cats ) ) : ?>
				<div class="post-card-tags">
					<?php
					$max_tags = $is_featured ? 3 : 2;
					foreach ( array_slice( $post_cats, 0, $max_tags ) as $cat ) {
						echo '<a href="' . esc_url( get_category_link( $cat->term_id ) ) . '" class="card-topic-tag">' . esc_html( $cat->name ) . '</a>';
					}
					?>
				</div>
			<?php endif; ?>
		</div>

		<h2 class="post-card-title">
			<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
		</h2>

		<div class="post-card-excerpt">
			<?php the_excerpt(); ?>
		</div>

		<div class="post-card-footer">
			<span class="post-card-author"><?php the_author(); ?></span>
			<a href="<?php the_permalink(); ?>" class="post-card-readmore">
				<?php esc_html_e( 'Read Article', 'mimrot' ); ?> <span class="readmore-arrow" aria-hidden="true">&rarr;</span>
			</a>
		</div>

	</div>

</article>
