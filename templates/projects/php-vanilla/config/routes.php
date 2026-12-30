<?php
declare(strict_types=1);

/**
 * Déclaration des routes nommées.
 * Convention de nommage : <domaine>.<action> (home.index, article.show).
 * Toute URL interne est ensuite générée par le nom, jamais en dur.
 */

use App\Controller\HomeController;
use App\Router;
use App\View\View;

return static function (Router $router, array $config): void {
    $view = new View($router);
    $home = new HomeController($view);

    $router->get('/', 'home.index', $home->index(...));
    $router->get('/exemples/{id:int}', 'example.show', $home->showExample(...));
};
