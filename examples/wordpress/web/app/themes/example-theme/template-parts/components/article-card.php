<?php
/**
 * Composant partagé : carte d'article.
 * Reçoit le post courant de la boucle, n'interroge rien lui-même :
 * réutilisable en liste, en recherche, en bloc « à lire aussi ».
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}
?>
<article <?php post_class('article-card'); ?>>
    <?php if (has_post_thumbnail()) : ?>
        <a class="article-card__media" href="<?php the_permalink(); ?>"
           aria-hidden="true" tabindex="-1">
            <?php the_post_thumbnail('medium', ['loading' => 'lazy']); ?>
        </a>
    <?php endif; ?>

    <div class="article-card__body">
        <h2 class="article-card__title">
            <a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
        </h2>
        <p class="article-card__meta">
            <time datetime="<?php echo esc_attr(get_the_date('c')); ?>">
                <?php echo esc_html(get_the_date()); ?>
            </time>
        </p>
        <div class="article-card__excerpt">
            <?php the_excerpt(); ?>
        </div>
        <a class="article-card__more" href="<?php the_permalink(); ?>">
            <?php
            printf(
                /* translators: %s : titre de l'article. */
                esc_html__('Lire la suite : %s', 'example-theme'),
                esc_html(get_the_title())
            );
            ?>
        </a>
    </div>
</article>
