<?php
/**
 * Amorçage du thème : charge les déclarations de inc/, rien d'autre.
 * Aucune logique, aucun affichage, aucun réglage d'environnement ici.
 */

declare(strict_types=1);

if (!defined('ABSPATH')) {
    exit;
}

require_once get_template_directory() . '/inc/setup.php';
require_once get_template_directory() . '/inc/enqueue.php';
