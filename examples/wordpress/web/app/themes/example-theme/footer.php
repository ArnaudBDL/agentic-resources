<?php
/**
 * Layout : pied de page. Ferme ce que header.php a ouvert.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}
?>
<footer class="layout-footer">
    <div class="layout-footer__inner">
        <nav aria-label="<?php esc_attr_e('Navigation de pied de page', 'example-theme'); ?>">
            <?php
            wp_nav_menu([
                'theme_location' => 'footer',
                'container' => false,
                'menu_class' => 'layout-footer__menu',
                'fallback_cb' => false,
            ]);
            ?>
        </nav>
        <p>
            <?php
            printf(
                /* translators: 1: année, 2: nom du site. */
                esc_html__('© %1$s %2$s', 'example-theme'),
                esc_html(wp_date('Y')),
                esc_html(get_bloginfo('name'))
            );
            ?>
        </p>
    </div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
