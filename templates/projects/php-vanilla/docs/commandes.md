# Aide-mémoire commandes — application PHP sans framework

> À copier dans `docs/` à la racine du projet créé, puis à tenir
> à jour au fil du projet. Versions : celles choisies à
> l'interview (`<version-php>`, `<version-sass>`), jamais figées ici.
> Toutes les commandes se lancent depuis `apps/web/`, sauf mention.

## Installation

```bash
cp .env.example .env        # puis remplir .env localement, jamais commité
composer install            # autoload PSR-4 + dépendances
composer dump-autoload      # après ajout d'une classe hors PSR-4
npm install                 # manifeste front : sass, @tabler/icons, compilateur retenu
```

## Développement

```bash
# Serveur intégré PHP, document root = public/ uniquement
php -S localhost:8000 -t public

# Compilation SCSS : assets/ -> public/ (scripts du package.json fourni ;
# le compilateur Vite/Webpack retenu à l'initialisation prend le relais)
npm run build:css
npm run watch:css
```

Vérifier dans le navigateur : `/` (accueil), `/exemples/42`
(paramètre typé), `/exemples/abc` (404, type refusé), une URL
inconnue (404), un POST sur `/` (405 avec en-tête `Allow`).

## Vérifications

```bash
# Syntaxe PHP de tout le squelette
find src config public views -name '*.php' -exec php -l {} \;

# Tests du projet (outil choisi à l'interview, ex. PHPUnit)
# vendor/bin/phpunit
```

## Git (rappel du workflow maison)

```bash
git switch -c feature/<nom>   # branche par feature
# Conventional Commits : feat:, fix:, docs:, chore: …
# merge dans dev, puis dev -> main = publication, après feu vert humain
```

## À ne jamais faire

- Servir autre chose que `public/` comme document root.
- Commiter `.env` ou un secret ; `.env.example` reste clés vides.
- Écrire une URL interne en dur : toujours le nom de route.
- Publier/déployer/pusher sans feu vert humain explicite.
