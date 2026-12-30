<?php
/**
 * Template : liste d'articles (feature de l'exemple).
 * Assemble les layouts et délègue chaque article au composant carte.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

get_header();
?>

<div class="layout-body">
    <main id="main" class="layout-main">
        <h1>
            <?php
            if (is_search()) {
                printf(
                    /* translators: %s : terme recherché. */
                    esc_html__('Résultats pour : %s', 'example-theme'),
                    esc_html(get_search_query())
                );
            } else {
                esc_html_e('Articles', 'example-theme');
            }
            ?>
        </h1>

        <?php if (have_posts()) : ?>
            <div class="article-list">
                <?php while (have_posts()) : ?>
                    <?php the_post(); ?>
                    <?php get_template_part('template-parts/components/article-card'); ?>
                <?php endwhile; ?>
            </div>

            <?php
            the_posts_pagination([
                'prev_text' => __('Précédent', 'example-theme'),
                'next_text' => __('Suivant', 'example-theme'),
            ]);
            ?>
        <?php else : ?>
            <p><?php esc_html_e('Aucun article pour le moment.', 'example-theme'); ?></p>
        <?php endif; ?>
    </main>

    <?php get_sidebar(); ?>
</div>

<?php
get_footer();
