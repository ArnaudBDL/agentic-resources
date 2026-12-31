<?php
/**
 * Layout : barre supérieure (top bar).
 * Emplacement des liens utilitaires, distinct du header principal.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}
?>
<div class="layout-top-bar">
    <div class="layout-top-bar__inner">
        <?php if (get_bloginfo('description')) : ?>
            <p class="layout-top-bar__tagline">
                <?php bloginfo('description'); ?>
            </p>
        <?php endif; ?>
        <?php get_search_form(); ?>
    </div>
</div>
