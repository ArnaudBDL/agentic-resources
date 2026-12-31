// 401/403/404/405/500 (+CSRF si cookie) : message neutre,
// detail journalise cote serveur. Textes translations/errors.*.yml
export function ErrorPage({ code = 404 }: { code?: number }) {
  return <main><h1>{code}</h1><p>Une erreur est survenue.</p></main>;
}
