<?php
declare(strict_types=1);

namespace App\Controller;

use App\Request;
use App\Response;
use App\Security\Csrf;
use App\Security\Session;
use App\Service\AuthService;
use App\Service\PasswordResetService;
use App\View\View;

/**
 * Inscription, connexion, déconnexion, mot de passe oublié.
 * Tous les POST vérifient le jeton CSRF avant tout traitement.
 */
final class AuthController extends Controller
{
    public function __construct(
        View $view,
        private readonly AuthService $auth,
        private readonly PasswordResetService $resets,
        private readonly array $config,
    ) {
        parent::__construct($view);
    }

    public function showRegister(Request $request, array $params): Response
    {
        return $this->render('pages/site/auth/register', ['title' => 'Créer un compte', 'error' => null]);
    }

    public function register(Request $request, array $params): Response
    {
        if (!Csrf::isValid($request->body)) {
            return $this->render('pages/site/auth/register', ['title' => 'Créer un compte', 'error' => 'Formulaire expiré, réessayez.'], 419);
        }
        $result = $this->auth->register(
            (string) $request->input('email', ''),
            (string) $request->input('password', ''),
        );
        if ($result['user'] === null) {
            return $this->render('pages/site/auth/register', ['title' => 'Créer un compte', 'error' => $result['error']], 422);
        }
        Session::login((int) $result['user']->id);
        Csrf::rotate();
        // Profil d'abord : c'est là que se renseigne le mémo anti-phishing.
        return $this->redirectToRoute('profile.index');
    }

    public function showLogin(Request $request, array $params): Response
    {
        return $this->render('pages/site/auth/login', ['title' => 'Connexion', 'error' => null]);
    }

    public function login(Request $request, array $params): Response
    {
        if (!Csrf::isValid($request->body)) {
            return $this->render('pages/site/auth/login', ['title' => 'Connexion', 'error' => 'Formulaire expiré, réessayez.'], 419);
        }
        $user = $this->auth->authenticate(
            (string) $request->input('email', ''),
            (string) $request->input('password', ''),
        );
        if ($user === null) {
            return $this->render('pages/site/auth/login', ['title' => 'Connexion', 'error' => 'Adresse e-mail ou mot de passe incorrect.'], 401);
        }
        Session::login((int) $user->id);
        Csrf::rotate();
        return $this->redirectToRoute('home.index');
    }

    public function logout(Request $request, array $params): Response
    {
        if (Csrf::isValid($request->body)) {
            Session::logout();
        }
        return $this->redirectToRoute('home.index');
    }

    public function showForgot(Request $request, array $params): Response
    {
        return $this->render('pages/site/auth/forgot', ['title' => 'Mot de passe oublié', 'sent' => false]);
    }

    public function forgot(Request $request, array $params): Response
    {
        if (Csrf::isValid($request->body)) {
            $appUrl = (string) ($this->config['url'] ?? '');
            $this->resets->request(
                (string) $request->input('email', ''),
                fn (string $token): string => $appUrl . $this->view->url('auth.reset', ['token' => $token]),
                fn (?string $memo, string $url): string => $this->view->render(
                    'emails/reset-password',
                    ['memo' => $memo, 'resetUrl' => $url, 'memoPosition' => $this->config['memo_position'] ?? 'start'],
                    'emails/layout',
                ),
            );
        }
        // Toujours le même écran, compte existant ou non.
        return $this->render('pages/site/auth/forgot', ['title' => 'Mot de passe oublié', 'sent' => true]);
    }

    public function showReset(Request $request, array $params): Response
    {
        return $this->render('pages/site/auth/reset', ['title' => 'Nouveau mot de passe', 'token' => $params['token'], 'error' => null]);
    }

    public function reset(Request $request, array $params): Response
    {
        if (!Csrf::isValid($request->body)) {
            return $this->render('pages/site/auth/reset', ['title' => 'Nouveau mot de passe', 'token' => $params['token'], 'error' => 'Formulaire expiré, réessayez.'], 419);
        }
        $error = $this->resets->reset((string) $params['token'], (string) $request->input('password', ''));
        if ($error !== null) {
            return $this->render('pages/site/auth/reset', ['title' => 'Nouveau mot de passe', 'token' => $params['token'], 'error' => $error], 422);
        }
        Session::logout();
        return $this->redirectToRoute('auth.login');
    }
}
