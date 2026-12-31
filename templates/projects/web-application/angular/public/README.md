# public/ — servi uniquement, plat

Repertoire servi/compilé uniquement, structure plate :
`css/`, `scripts/`, `images/`, `font/`, `audio/`, `video/`
seulement si nécessaire. Aucune source éditée à la main ici :
les sources vivent dans `src/` (SCSS, composants) et sont
compilées par le build Angular. `robots.txt` / `sitemap.xml`
générés (build ou SSR), jamais maintenus à la main ;
`security.txt` sous `.well-known/` avant production.
