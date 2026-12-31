# Companion — SaaS B2B

Statut : draft / experimental, exemples génériques, aucun
projet réel. S'applique pendant le cadrage (BOOTSTRAP),
en complément des conventions — jamais à leur place.
Les transverses RBAC et RGPD/sécurité vivent en
conventions/policies, pas en companions.

Frontières : comptes organisations, abonnements, rôles.

## Contenu

- Acteurs : organisation cliente, admin global, manager limité, utilisateurs finaux.
- Manques : facturation récurrente, isolation des données par organisation, rôles.
- Livrables : onboarding organisation, abonnements, audit, exports.
- DoR : modèle tarifaire, isolation testée (IDOR), sauvegardes chiffrées.
- Anti-patterns : multi-tenant sans tests d'isolation, rôles codés en dur.

## Questions d'initialisation propres au domaine

À poser si le brief est muet, en plus des questions d'initialisation canoniques de `BOOTSTRAP.md`
de BOOTSTRAP (référencées, non recopiées) ; réponses tracées
dans le profil du projet.
