// Cookie consent : refus aussi simple qu'accepter, par catégorie
// mesure/publicité, aucun traceur avant consentement, persisté et
// modifiable depuis le footer. Emplacements mesure/pub préparés :
// activation seulement si la catégorie est acceptée.
function consentChoice() {
  try { return JSON.parse(localStorage.getItem('cookie-consent')); }
  catch (e) { return null; }
}
function saveConsent(analytics, ads) {
  localStorage.setItem('cookie-consent',
    JSON.stringify({ analytics: analytics, ads: ads }));
  document.getElementById('cookie-consent').hidden = true;
}
