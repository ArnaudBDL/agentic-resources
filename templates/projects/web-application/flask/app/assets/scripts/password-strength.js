// Indicateur de force de mot de passe (inscription, recréation) :
// évaluation côté client type zxcvbn, jauge + libellé, le mot de
// passe ne part jamais chez un tiers pour évaluation.
// Modèle : bitwarden.com/password-strength
async function passwordStrength(value) {
  const { zxcvbn } = await import('@zxcvbn-ts/core');
  const score = zxcvbn(value).score; // 0..4
  return { score: score,
    label: ['Très faible','Faible','Moyen','Fort','Très fort'][score] };
}
