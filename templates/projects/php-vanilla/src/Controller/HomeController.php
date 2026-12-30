<?php
declare(strict_types=1);

namespace App\Controller;

use App\Request;
use App\Response;

/** Contrôleur d'exemple : une action = une route nommée. */
final class HomeController extends Controller
{
    /** @param array<string,mixed> $params paramètres de route typés */
    public function index(Request $request, array $params): Response
    {
        return $this->render('pages/site/homepage/index', [
            'title' => 'Accueil',
            'message' => 'Bienvenue.',
        ]);
    }

    /** Exemple de paramètre typé : {id:int} arrive déjà en int. */
    public function showExample(Request $request, array $params): Response
    {
        return $this->render('pages/site/example/example', [
            'title' => 'Exemple',
            'id' => $params['id'],
        ]);
    }
}
