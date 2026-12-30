<?php
/**
 * Styles et scripts du thème, versionnés pour le cache.
 * Le SCSS (assets/scss/) est compilé par le projet créé vers
 * assets/css/main.css : ce fichier ne fait que le déclarer.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

add_action('wp_enqueue_scripts', static function (): void {
    $theme = wp_get_theme();
    $version = $theme->get('Version');

    wp_enqueue_style(
        'example-theme-main',
        get_template_directory_uri() . '/assets/css/main.css',
        [],
        is_string($version) && '' !== $version ? $version : null
    );

    // Scripts éventuels : déclarés ici, en pied de page, jamais en dur
    // dans les templates.
});
