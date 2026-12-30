<?php
declare(strict_types=1);

namespace App;

/**
 * Routeur minimal : routes nommées, paramètres typés, 404/405.
 *
 * Déclaration :
 *   $router->get('/articles/{id:int}', 'article.show', $handler);
 *   $router->post('/articles', 'article.create', $handler);
 *
 * Types de paramètres reconnus :
 *   {nom}       segment sans slash        -> string
 *   {nom:int}   chiffres uniquement       -> int
 *   {nom:slug}  minuscules, chiffres, '-' -> string
 *
 * Le handler reçoit (Request $request, array $params) et
 * retourne une Response. Les URL se génèrent par le nom :
 *   $router->url('article.show', ['id' => 42])  // /articles/42
 */
final class Router
{
    /** @var list<array{method:string,pattern:string,name:string,handler:callable,regex:string,params:array<string,string>}> */
    private array $routes = [];

    /** @var array<string,int> nom de route -> index dans $routes */
    private array $byName = [];

    /** @param callable(Request, array<string,mixed>): Response $handler */
    public function get(string $pattern, string $name, callable $handler): void
    {
        $this->add('GET', $pattern, $name, $handler);
    }

    /** @param callable(Request, array<string,mixed>): Response $handler */
    public function post(string $pattern, string $name, callable $handler): void
    {
        $this->add('POST', $pattern, $name, $handler);
    }

    /** @param callable(Request, array<string,mixed>): Response $handler */
    public function add(string $method, string $pattern, string $name, callable $handler): void
    {
        if (isset($this->byName[$name])) {
            throw new \LogicException("Nom de route déjà utilisé : {$name}");
        }
        [$regex, $params] = $this->compile($pattern);
        $this->byName[$name] = count($this->routes);
        $this->routes[] = [
            'method' => strtoupper($method),
            'pattern' => $pattern,
            'name' => $name,
            'handler' => $handler,
            'regex' => $regex,
            'params' => $params,
        ];
    }

    public function dispatch(Request $request): Response
    {
        $allowedMethods = [];

        foreach ($this->routes as $route) {
            if (preg_match($route['regex'], $request->path, $matches) !== 1) {
                continue;
            }
            if ($route['method'] !== $request->method) {
                // Le chemin existe, pas la méthode : candidat 405.
                $allowedMethods[] = $route['method'];
                continue;
            }
            $params = [];
            foreach ($route['params'] as $param => $type) {
                $value = $matches[$param];
                $params[$param] = $type === 'int' ? (int) $value : $value;
            }
            return ($route['handler'])($request, $params);
        }

        if ($allowedMethods !== []) {
            return $this->errorResponse($request, 405, [
                'Allow' => implode(', ', array_unique($allowedMethods)),
            ]);
        }
        return $this->errorResponse($request, 404);
    }

    /**
     * Génère l'URL d'une route nommée. Échoue tôt si un paramètre
     * manque ou ne respecte pas son type : mieux vaut une erreur
     * au rendu qu'un lien cassé en production.
     *
     * @param array<string,mixed> $params
     */
    public function url(string $name, array $params = []): string
    {
        if (!isset($this->byName[$name])) {
            throw new \LogicException("Route inconnue : {$name}");
        }
        $route = $this->routes[$this->byName[$name]];
        $url = $route['pattern'];

        foreach ($route['params'] as $param => $type) {
            if (!array_key_exists($param, $params)) {
                throw new \LogicException("Paramètre manquant '{$param}' pour la route '{$name}'");
            }
            $value = (string) $params[$param];
            $valid = match ($type) {
                'int' => ctype_digit($value),
                'slug' => preg_match('/^[a-z0-9]+(?:-[a-z0-9]+)*$/', $value) === 1,
                default => $value !== '' && !str_contains($value, '/'),
            };
            if (!$valid) {
                throw new \LogicException("Paramètre '{$param}' invalide ({$type}) pour la route '{$name}'");
            }
            $url = str_replace(
                ['{' . $param . ':' . $type . '}', '{' . $param . '}'],
                rawurlencode($value),
                $url,
            );
        }
        return $url;
    }

    /** @return array{0:string,1:array<string,string>} regex et types par paramètre */
    private function compile(string $pattern): array
    {
        $params = [];
        $regex = preg_replace_callback(
            '/\{([a-zA-Z_][a-zA-Z0-9_]*)(?::(int|slug))?\}/',
            static function (array $m) use (&$params): string {
                $type = $m[2] ?? 'string';
                $params[$m[1]] = $type;
                $fragment = match ($type) {
                    'int' => '\d+',
                    'slug' => '[a-z0-9]+(?:-[a-z0-9]+)*',
                    default => '[^/]+',
                };
                return '(?P<' . $m[1] . '>' . $fragment . ')';
            },
            $pattern,
        );
        return ['#^' . $regex . '$#', $params];
    }

    /** @param array<string,string> $headers */
    private function errorResponse(Request $request, int $status, array $headers = []): Response
    {
        // Vue d'erreur si elle existe, sinon texte simple.
        // Le rendu complet passe par le contrôleur de base en usage normal.
        $file = dirname(__DIR__) . "/views/pages/errors/{$status}.php";
        if (is_file($file)) {
            ob_start();
            $path = $request->path;
            include $file;
            $body = (string) ob_get_clean();
        } else {
            $body = $status === 404 ? 'Page introuvable.' : 'Méthode non autorisée.';
        }
        return new Response($body, $status, ['Content-Type' => 'text/html; charset=UTF-8'] + $headers);
    }
}
