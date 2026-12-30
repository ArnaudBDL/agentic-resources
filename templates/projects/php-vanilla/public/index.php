<?php
declare(strict_types=1);

/**
 * Front controller unique. Seul point d'entrée HTTP :
 * le document root du serveur pointe sur ce dossier public/.
 */

use App\Request;
use App\Router;

require dirname(__DIR__) . '/vendor/autoload.php';

$config = require dirname(__DIR__) . '/config/config.php';

if (($config['debug'] ?? false) === true) {
    error_reporting(E_ALL);
    ini_set('display_errors', '1');
} else {
    ini_set('display_errors', '0');
}

$router = new Router();
(require dirname(__DIR__) . '/config/routes.php')($router, $config);

$request = Request::fromGlobals();
$response = $router->dispatch($request);
$response->send();
