---
name: multilingual-application
description: Application multilingue imposée français et anglais, langue par défaut configurable, textes externalisés, sélecteur de langue, hreflang/SEO aligné.
status: draft
maturity: experimental
---

# Convention — Application multilingue (français et anglais)

Toute application avec interface est **multilingue français et
anglais dès la génération**, quelle que soit la stack.

## Règles

1. **Deux langues livrées** : `fr` et `en`, complètes sur le
   périmètre livré. Une langue à moitié traduite (clés manquantes,
   repli silencieux visible) est un défaut bloquant.
2. **Langue par défaut configurable** (configuration déclarative /
   environnement), jamais codée en dur dans les vues. Si le brief
   est muet, la langue par défaut se demande à l'initialisation ;
   réponse tracée au profil du projet.
3. **Textes externalisés** : tous les textes d'interface vivent
   dans **`app/translations/`**, découpés **par domaine et par
   langue dès le départ** : `domaine.fr.yml`, `domaine.en.yml`
   (même nom de domaine que routes/contrôleur/vues).
   **Jamais de texte en dur dans les vues** — ni libellés, ni
   messages, ni placeholders, ni `aria-label`. Les contenus
   métier traduisibles suivent le modèle de données du projet,
   pas les vues.
   - Chargeur de traductions dans `src/` ; `app/translations/`
     ne contient que des données.
   - **Clés identiques entre langues** : contrôle de parité
     (script ou test) qui échoue si une clé manque d'un côté.
   - Framework imposant son emplacement de traductions : suivre
     le framework, garder le découpage domaine + langue si
     possible, écart documenté au profil.
4. **Sélecteur de langue dans le header**, site **et** admin.
   Choix **mémorisé** (cookie/session) ; **URL préfixée par la
   langue** (`/fr/…`, `/en/…`) pour le SEO, `hreflang` alignés
   (règle 5). Si compte utilisateur : la préférence de langue est
   aussi enregistrée au **profil** et prime à la connexion.
   Jamais de détection qui écrase un choix explicite.
5. **SEO aligné** : `hreflang` réciproques `fr`/`en`/`x-default`,
   `lang` correct par page, canonical par langue, sitemap avec
   alternates, OpenGraph `og:locale` et `og:locale:alternate`.
   Voir convention SEO/GEO.
6. **Formats localisés** : dates, nombres, devises, pluriels selon
   la langue active ; fuseau et devise restent des décisions du
   projet, pas de la langue d'affichage.
7. **E-mails et erreurs** dans la langue de l'utilisateur quand
   elle est connue, sinon langue par défaut ; messages publics
   neutres dans les deux langues.
8. Ajout d'une troisième langue : même mécanique, aucun
   réaménagement des vues.

## Clause sans objet

Multilingue imposé si interface utilisateur ; sans objet CLI, bibliothèque, API seule sans textes, prototype jetable ; outil interne : question, défaut une langue si équipe francophone.
