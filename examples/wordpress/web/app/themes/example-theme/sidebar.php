<?php
/**
 * Layout : barre latérale. N'affiche rien si aucun widget n'est placé :
 * pas de colonne vide, pas de contenu factice.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

if (!is_active_sidebar('sidebar-1')) {
    return;
}
?>
<aside class="layout-sidebar"
       aria-label="<?php esc_attr_e('Barre latérale', 'example-theme'); ?>">
    <?php dynamic_sidebar('sidebar-1'); ?>
</aside>
