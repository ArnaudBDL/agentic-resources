// Controleur du domaine seo, surface site.
// Sitemap et robots generes, jamais statiques : le sitemap lit
// config/routes.js et le catalogue en base ; robots refuse les
// robots d'entrainement IA par defaut (reversible, decision
// client a l'initialisation), recherche autorisee.
// Convention : conventions/general/seo-geo.md.

function sitemap(req, res) {
  // TODO projet : enumerer les pages publiques (routes site sans
  // garde + catalogue en base), URL absolues via APP_URL,
  // hreflang FR/EN par page.
  res.type('application/xml').send(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    '</urlset>');
}

function robots(req, res) {
  res.type('text/plain').send([
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /manager',
    '',
    '# Robots d\'entrainement IA refuses par defaut (reversible)',
    'User-agent: GPTBot',
    'Disallow: /',
    'User-agent: ClaudeBot',
    'Disallow: /',
    'User-agent: CCBot',
    'Disallow: /',
    '',
    'Sitemap: /sitemap.xml',
    '',
  ].join('\n'));
}

module.exports = { sitemap, robots };
