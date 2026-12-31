# Module — Intake dossier

Statut : draft / experimental, exemples génériques, aucun
projet réel. S'applique pendant le cadrage (BOOTSTRAP),
en complément des conventions — jamais à leur place.
Les transverses RBAC et RGPD/sécurité vivent en
conventions/policies, pas en companions.

Collecte structurée des informations d'ouverture de
dossier, après qualification.

## Contenu

- Parcours par étapes selon le type de dossier : identité,
  situation, pièces (via `coffre-espace-pieces.md`),
  consentements et signatures si requises.
- Reprise possible, sauvegarde automatique, indicateur
  de complétude côté cabinet ; relance douce des dossiers
  incomplets selon `../acquisition-qualification.md`.
- Vérifications de cohérence sans bloquer : les écarts
  sont signalés au cabinet, pas tranchés par l'outil.
- Données minimales : chaque champ justifié par une
  obligation ou une décision du cabinet.

## Anti-patterns

- Tout demander d'emblée, champs libres là où une liste
  suffit, double saisie avec le logiciel métier.
