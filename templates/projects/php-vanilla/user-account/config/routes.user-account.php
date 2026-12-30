<?php
declare(strict_types=1);

/**
 * Routes du module compte utilisateur, à inclure depuis
 * config/routes.php du projet :
 *
 *   $userAccount = require __DIR__ . '/routes.user-account.php';
 *   $userAccount($router, $view, $config + require __DIR__ . '/user-account.php',
 *       $userRepository, $mailer);
 *
 * $userRepository et $mailer sont construits par le projet
 * (PDO depuis l'environnement, transport mail choisi).
 * Démarrer la session avant le dispatch (Session::start()).
 */

use App\Controller\AuthController;
use App\Controller\ProfileController;
use App\Repository\UserRepository;
use App\Router;
use App\Service\AuthService;
use App\Service\Mailer;
use App\Service\PasswordResetService;
use App\View\View;

return static function (
    Router $router,
    View $view,
    array $config,
    UserRepository $users,
    Mailer $mailer,
): void {
    $auth = new AuthController(
        $view,
        new AuthService($users, (int) ($config['password_min_length'] ?? 12)),
        new PasswordResetService(
            $users,
            $mailer,
            (int) ($config['reset_token_ttl_minutes'] ?? 60),
            (int) ($config['password_min_length'] ?? 12),
        ),
        $config,
    );
    $profile = new ProfileController($view, $users, $config);

    $router->get('/inscription', 'auth.register', $auth->showRegister(...));
    $router->post('/inscription', 'auth.register.submit', $auth->register(...));
    $router->get('/connexion', 'auth.login', $auth->showLogin(...));
    $router->post('/connexion', 'auth.login.submit', $auth->login(...));
    $router->post('/deconnexion', 'auth.logout', $auth->logout(...));
    $router->get('/mot-de-passe-oublie', 'auth.forgot', $auth->showForgot(...));
    $router->post('/mot-de-passe-oublie', 'auth.forgot.submit', $auth->forgot(...));
    $router->get('/reinitialiser/{token}', 'auth.reset', $auth->showReset(...));
    $router->post('/reinitialiser/{token}', 'auth.reset.submit', $auth->reset(...));
    $router->get('/profil', 'profile.index', $profile->index(...));
    $router->post('/profil', 'profile.update', $profile->update(...));
};
