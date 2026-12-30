# Fixtures

Fixtures de développement/test, **obligatoires dès qu'il y a une
base de données** : le catalogue et les données métier vivent en
base, pas en dur dans le code. Seed de données initiales éventuel
dans `.database/seeds/`. Fixtures idempotentes, séparées des
migrations de schéma (`.database/migrations/`).

Comptes fictifs de développement (défaut maison) : `john@doe.com`
(admin), `bob@doe.com` (user), `jane@doe.com` (contributrice), mot
de passe de développement commun `dev-password` documenté comme
tel. **Développement uniquement, jamais en production.**

Commande de chargement : à brancher sur l'outil du projet et à
documenter dans `docs/commandes.md` du projet créé.
