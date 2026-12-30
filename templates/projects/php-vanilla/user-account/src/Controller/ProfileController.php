<?php
declare(strict_types=1);

namespace App\Controller;

use App\Entity\User;
use App\Repository\UserRepository;
use App\Request;
use App\Response;
use App\Security\Csrf;
use App\Security\Session;
use App\View\View;

/**
 * Espace profil : nom affiché, mémo anti-phishing, genre
 * optionnel (si activé). La barre d'alerte s'affiche tant que
 * le mémo est vide (composant memo-alert-bar, dans le layout).
 */
final class ProfileController extends Controller
{
    public function __construct(
        View $view,
        private readonly UserRepository $users,
        private readonly array $config,
    ) {
        parent::__construct($view);
    }

    public function index(Request $request, array $params): Response
    {
        $user = $this->currentUser();
        if ($user === null) {
            return $this->redirectToRoute('auth.login');
        }
        return $this->render('pages/site/profile/index', [
            'title' => 'Mon profil',
            'user' => $user,
            'genderEnabled' => (bool) ($this->config['gender_enabled'] ?? false),
            'genders' => User::GENDERS,
            'saved' => false,
            'error' => null,
        ]);
    }

    public function update(Request $request, array $params): Response
    {
        $user = $this->currentUser();
        if ($user === null) {
            return $this->redirectToRoute('auth.login');
        }
        if (!Csrf::isValid($request->body)) {
            return $this->renderProfile($user, 'Formulaire expiré, réessayez.', 419);
        }

        $memo = trim((string) $request->input('anti_phishing_memo', ''));
        $user->antiPhishingMemo = $memo === '' ? null : mb_substr($memo, 0, 120);

        $displayName = trim((string) $request->input('display_name', ''));
        $user->displayName = $displayName === '' ? null : mb_substr($displayName, 0, 120);

        if (!empty($this->config['gender_enabled'])) {
            $gender = (string) $request->input('gender', '');
            if ($gender !== '' && !in_array($gender, User::GENDERS, true)) {
                return $this->renderProfile($user, 'Valeur de genre non admise.', 422);
            }
            $user->gender = $gender === '' ? null : $gender;
        }

        $this->users->update($user);
        return $this->render('pages/site/profile/index', [
            'title' => 'Mon profil',
            'user' => $user,
            'genderEnabled' => (bool) ($this->config['gender_enabled'] ?? false),
            'genders' => User::GENDERS,
            'saved' => true,
            'error' => null,
        ]);
    }

    private function currentUser(): ?User
    {
        $id = Session::userId();
        return $id === null ? null : $this->users->findById($id);
    }

    private function renderProfile(User $user, string $error, int $status): Response
    {
        return $this->render('pages/site/profile/index', [
            'title' => 'Mon profil',
            'user' => $user,
            'genderEnabled' => (bool) ($this->config['gender_enabled'] ?? false),
            'genders' => User::GENDERS,
            'saved' => false,
            'error' => $error,
        ], $status);
    }
}
