// FR/EN, URL prefixee, hreflang aligne en prerender/SSR.
export function LanguageSelector() {
  return (<nav aria-label="Langue">
    <a href="/fr/" hrefLang="fr">FR</a> <a href="/en/" hrefLang="en">EN</a>
  </nav>);
}
