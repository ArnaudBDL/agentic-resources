<?php
/**
 * Layout : fil d'Ariane (breadcrumb).
 * Volontairement simple : accueil, puis titre courant hors accueil.
 * Un projet réel brancherait ici sa source de hiérarchie.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

if (is_front_page()) {
    return;
}
?>
<nav class="layout-breadcrumb"
     aria-label="<?php esc_attr_e("Fil d'Ariane", 'example-theme'); ?>">
    <ol>
        <li>
            <a href="<?php echo esc_url(home_url('/')); ?>">
                <?php esc_html_e('Accueil', 'example-theme'); ?>
            </a>
        </li>
        <li aria-current="page">
            <?php echo esc_html(wp_get_document_title()); ?>
        </li>
    </ol>
</nav>
