# Fixtures

Fixtures de développement/test, **obligatoires dès qu'il y a une
base de données** : le catalogue et les données métier vivent en
base, pas en dur dans le code. Seed de données initiales éventuel
dans `.database/seeds/`. Fixtures idempotentes (rejouables sans
doublon), séparées des migrations de schéma.

Comptes fictifs de développement (défaut maison) :

| E-mail | Rôle |
|---|---|
| `john@doe.com` | admin |
| `bob@doe.com` | user |
| `jane@doe.com` | contributrice |

Mot de passe de développement commun : `dev-password`, documenté
comme tel. **Développement uniquement, jamais en production** ni sur
un environnement exposé ; à supprimer/désactiver avant mise en
production.

Commande de chargement (à brancher sur l'outil retenu et documenter
dans le README du projet) :

```bash
npm run fixtures:load
```
