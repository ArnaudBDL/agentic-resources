<?php
declare(strict_types=1);

namespace App\Controller;

use App\Response;
use App\View\View;

/** Base commune : rendu de vue et redirection par nom de route. */
abstract class Controller
{
    public function __construct(protected readonly View $view)
    {
    }

    /** @param array<string,mixed> $data */
    protected function render(string $template, array $data = [], int $status = 200): Response
    {
        return new Response($this->view->render($template, $data), $status);
    }

    /** @param array<string,mixed> $params */
    protected function redirectToRoute(string $routeName, array $params = []): Response
    {
        return Response::redirect($this->view->url($routeName, $params));
    }
}
