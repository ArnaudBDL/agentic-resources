<?php
/**
 * Layout : en-tête de page (top bar + header + navigation).
 * Ouvert ici, fermé dans footer.php. Aucune logique métier.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<a class="skip-link" href="#main">
    <?php esc_html_e('Aller au contenu', 'example-theme'); ?>
</a>

<?php get_template_part('template-parts/layouts/top-bar'); ?>

<header class="layout-header">
    <div class="layout-header__inner">
        <?php if (has_custom_logo()) : ?>
            <?php the_custom_logo(); ?>
        <?php else : ?>
            <a class="layout-header__brand" href="<?php echo esc_url(home_url('/')); ?>">
                <?php bloginfo('name'); ?>
            </a>
        <?php endif; ?>

        <nav class="layout-header__nav"
             aria-label="<?php esc_attr_e('Navigation principale', 'example-theme'); ?>">
            <?php
            wp_nav_menu([
                'theme_location' => 'primary',
                'container' => false,
                'menu_class' => 'layout-header__menu',
                'fallback_cb' => false,
            ]);
            ?>
        </nav>
    </div>
</header>

<?php get_template_part('template-parts/layouts/breadcrumb'); ?>
