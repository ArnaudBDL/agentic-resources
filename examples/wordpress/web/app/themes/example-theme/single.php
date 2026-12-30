<?php
/**
 * Template : article seul. Même assemblage de layouts que la liste.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

get_header();
?>

<div class="layout-body">
    <main id="main" class="layout-main">
        <?php while (have_posts()) : ?>
            <?php the_post(); ?>
            <article <?php post_class('article-single'); ?>>
                <h1><?php the_title(); ?></h1>
                <p class="article-single__meta">
                    <time datetime="<?php echo esc_attr(get_the_date('c')); ?>">
                        <?php echo esc_html(get_the_date()); ?>
                    </time>
                </p>
                <?php if (has_post_thumbnail()) : ?>
                    <?php the_post_thumbnail('large'); ?>
                <?php endif; ?>
                <div class="article-single__content">
                    <?php the_content(); ?>
                </div>
                <?php
                wp_link_pages([
                    'before' => '<nav aria-label="'
                        . esc_attr__('Pages de l’article', 'example-theme') . '">',
                    'after' => '</nav>',
                ]);
                ?>
            </article>
        <?php endwhile; ?>
    </main>

    <?php get_sidebar(); ?>
</div>

<?php
get_footer();
