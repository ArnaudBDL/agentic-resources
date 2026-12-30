<?php
/**
 * Déclarations du thème : supports, menus, zone de widgets.
 * Tout passe par les hooks WordPress, jamais d'effet de bord direct.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', static function (): void {
    load_theme_textdomain(
        'example-theme',
        get_template_directory() . '/languages'
    );

    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);
    add_theme_support('custom-logo');

    register_nav_menus([
        'primary' => __('Menu principal', 'example-theme'),
        'footer' => __('Menu de pied de page', 'example-theme'),
    ]);
});

add_action('widgets_init', static function (): void {
    register_sidebar([
        'name' => __('Barre latérale', 'example-theme'),
        'id' => 'sidebar-1',
        'description' => __('Zone de widgets de la sidebar.', 'example-theme'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget' => '</section>',
        'before_title' => '<h2 class="widget__title">',
        'after_title' => '</h2>',
    ]);
});
