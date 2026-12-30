<?php
/**
 * Thème maison — amorce navigation mobile.
 *
 * Le reste de la configuration du thème (supports, menus,
 * blocs) se décide au cadrage ; ce fichier ne met en file que
 * le script et les styles de la navigation mobile.
 */

if (! defined('ABSPATH')) {
    exit;
}

// Script offcanvas + styles compilés depuis assets/scss/.
add_action('wp_enqueue_scripts', static function (): void {
    wp_enqueue_style(
        'mon-theme-mobile-nav',
        get_theme_file_uri('assets/css/mobile-nav.css'),
        [],
        null
    );
    wp_enqueue_script(
        'mon-theme-mobile-nav',
        get_theme_file_uri('assets/scripts/mobile-nav.js'),
        [],
        null,
        true
    );
});
