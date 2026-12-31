# Module — Coffre / espace pièces client

Statut : draft / experimental, exemples génériques, aucun
projet réel. S'applique pendant le cadrage (BOOTSTRAP),
en complément des conventions — jamais à leur place.
Les transverses RBAC et RGPD/sécurité vivent en
conventions/policies, pas en companions.

Espace client confidentiel pour déposer et consulter les
pièces d'un dossier, accès nominatif.

## Contenu

- Détail qui fait foi, non recopié ici :
  `conventions/general/security.md` (uploads isolés,
  chiffrement, sauvegardes chiffrées),
  `conventions/identity/authentication.md` (comptes,
  2FA, alertes de connexion), règles données
  personnelles (chiffrement au repos, minimisation).
- Dépôt par le client et par le cabinet, liste des pièces
  attendues avec état (demandée, reçue, validée),
  notification sans contenu sensible dans l'email.
- Droits par dossier : un client ne voit que ses pièces ;
  tests d'autorisation IDOR obligatoires.
- Durée de conservation et export/suppression définis
  avec le cabinet (obligations professionnelles).

## Anti-patterns

- Lien de partage public, pièces jointes par email en
  clair, noms de fichiers exposant le dossier.
