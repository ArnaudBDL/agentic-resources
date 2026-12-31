<?php
declare(strict_types=1);

namespace App\View;

use App\Router;

/**
 * Rendu de vues PHP avec layout.
 *
 * Dans une vue, $view est disponible :
 *   <?= $view->e($titre) ?>            échappement HTML
 *   <?= $view->url('home') ?>          URL par nom de route
 *   <?= $view->component('alert', ['type' => 'info', 'message' => '…']) ?>
 *
 * Les layouts vivent dans views/layouts/site/ et views/layouts/admin/, les composants partagés
 * dans views/components/<composant>/, les pages dans
 * views/pages/site/<page>/ et views/pages/admin/<page>/.
 */
final class View
{
    private string $viewsDir;

    public function __construct(private readonly Router $router, ?string $viewsDir = null)
    {
        $this->viewsDir = $viewsDir ?? dirname(__DIR__, 2) . '/views';
    }

    /** Échappe une valeur pour l'affichage HTML. Toujours l'utiliser. */
    public function e(mixed $value): string
    {
        return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }

    /** @param array<string,mixed> $params */
    public function url(string $routeName, array $params = []): string
    {
        return $this->router->url($routeName, $params);
    }

    /**
     * Rend une page dans un layout (défaut : layouts/site/main).
     * La vue reçoit $data extrait + $view ; le layout reçoit en
     * plus $content (HTML de la page déjà rendu).
     *
     * @param array<string,mixed> $data
     */
    public function render(string $template, array $data = [], string $layout = 'layouts/site/main'): string
    {
        $content = $this->renderPartial($template, $data);
        return $this->renderPartial($layout, $data + ['content' => $content]);
    }

    /**
     * Rend un composant partagé de views/components/.
     *
     * @param array<string,mixed> $data
     */
    public function component(string $name, array $data = []): string
    {
        return $this->renderPartial('components/' . $name . '/' . $name, $data);
    }

    /** @param array<string,mixed> $data */
    private function renderPartial(string $template, array $data): string
    {
        $file = $this->viewsDir . '/' . $template . '.php';
        if (!is_file($file)) {
            throw new \RuntimeException("Vue introuvable : {$template}");
        }
        $view = $this;
        extract($data, EXTR_SKIP);
        ob_start();
        include $file;
        return (string) ob_get_clean();
    }
}
