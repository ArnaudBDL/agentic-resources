# Documentation du projet — gabarit

## Objet

Ce dossier est le gabarit de la documentation technique d'un projet,
selon le plan numéroté canonique de la convention
`documentation-convention` : chapitres 00 à 19, annexe 99, un fichier
Markdown par chapitre.

On le copie dans le dépôt du projet (par exemple sous `docs/`), puis on
remplit chaque chapitre depuis le code et le contexte réel du projet —
à la main, ou avec le skill `project-documentation-skill`. Les
placeholders entre crochets et les questions guides disparaissent au fur
et à mesure du remplissage ; aucun ne doit subsister dans une
documentation livrée.

## Mode d'emploi

1. **Copier** ce dossier dans le projet et renommer ce fichier en index
   de la documentation du projet (il reste le `README.md` du dossier).
2. **Choisir les chapitres** selon la réalité du projet (voir
   « Conditionnalité ») et supprimer les fichiers sans objet.
3. **Remplir chapitre par chapitre**, dans l'ordre du plan : introduction
   et architecture d'abord, exploitation ensuite. Chaque fait vient du
   code, de la configuration versionnée ou d'un contexte validé ; ce qui
   n'est pas vérifié porte la mention « à confirmer ».
4. **Nettoyer** : retirer placeholders, questions guides et sections sans
   contenu réel ; vérifier qu'aucun secret, compte réel ou adresse
   interne sensible ne figure dans les chapitres (policy
   `secrets-hygiene-policy`).
5. **Tenir à jour** dans le même cycle que le code : un changement qui
   modifie un fait documenté met à jour le chapitre concerné dans la même
   livraison.

## Le plan

| Fichier | Chapitre | Présent dans ce projet |
|---|---|---|
| `00-introduction.md` | Introduction | [oui / non — raison si absent] |
| `01-app-access.md` | Accès à l'application | [oui / non — raison si absent] |
| `02-repository.md` | Dépôt de code | [oui / non — raison si absent] |
| `03-architecture.md` | Architecture | [oui / non — raison si absent] |
| `04-frontend.md` | Frontend | [oui / non — raison si absent] |
| `05-backend.md` | Backend | [oui / non — raison si absent] |
| `06-database.md` | Base de données | [oui / non — raison si absent] |
| `07-environment.md` | Environnements | [oui / non — raison si absent] |
| `08-docker.md` | Conteneurs (Docker) | [oui / non — raison si absent] |
| `09-reverse-proxy.md` | Reverse proxy | [oui / non — raison si absent] |
| `10-configuration.md` | Configuration applicative | [oui / non — raison si absent] |
| `11-build-assets.md` | Build des assets | [oui / non — raison si absent] |
| `12-security.md` | Sécurité | [oui / non — raison si absent] |
| `13-ci-cd.md` | Intégration et déploiement continus (CI/CD) | [oui / non — raison si absent] |
| `14-deployment.md` | Déploiement | [oui / non — raison si absent] |
| `15-monitoring.md` | Monitoring et journaux | [oui / non — raison si absent] |
| `16-troubleshooting.md` | Dépannage | [oui / non — raison si absent] |
| `17-contributing.md` | Contribution | [oui / non — raison si absent] |
| `18-conventions.md` | Conventions du projet | [oui / non — raison si absent] |
| `19-glossary.md` | Glossaire | [oui / non — raison si absent] |
| `99-appendix.md` | Annexes | [oui / non — raison si absent] |

La colonne « Présent » est remplie à l'installation du gabarit : elle
distingue un chapitre sans objet d'un chapitre pas encore écrit, et
donne la raison de chaque absence en une ligne.

## Conditionnalité

Le plan est un maximum, pas une obligation :

- pas de frontend distinct : pas de chapitre 04 ni 11 ;
- pas de base de données : pas de chapitre 06 ;
- pas de conteneurs : pas de chapitre 08 ; pas de reverse proxy : pas
  de chapitre 09 ;
- pas de CI/CD : chapitre 13 absent ou réduit à la façon de livrer sans
  elle, si le chapitre 14 ne suffit pas ;
- un seul environnement : le chapitre 07 le dit, sans inventer de
  recette ;
- projet fermé aux contributions externes : le chapitre 17 décrit le
  workflow interne, ou est absent.

Règles : **ne jamais renuméroter** (un chapitre absent laisse un trou,
les autres numéros gardent leur sens) ; tracer chaque absence dans le
tableau ci-dessus ; créer plus tard un chapitre devenu nécessaire à son
numéro prévu ; traiter un sujet hors plan en section du chapitre le plus
proche, en annexe 99, ou en chapitre supplémentaire après 19 si le sujet
est durable — jamais en numérotation parallèle.

## Structure d'un chapitre

Chaque gabarit suit la même ossature : titre numéroté, **Objet** (ce que
le chapitre couvre et ne couvre pas), sections de contenu avec
placeholders et questions guides, **Bonnes pratiques**, **Références**
(liens relatifs vers les autres chapitres et les ressources de la
bibliothèque). Un chapitre court et exact vaut mieux qu'un chapitre long
et périmé.

## Langue et nommage

Les noms de fichiers `NN-slug.md` (slug en anglais) sont ceux du plan
canonique : on ne les traduit ni ne les renomme. La langue du contenu
est celle de l'équipe et du client, choisie une fois et notée ici :
[langue retenue]. Les liens entre chapitres sont relatifs.

## Références

- Convention `documentation-convention` : plan, rôles, règles de mise à
  jour, ce qui ne va jamais dans la documentation.
- Skill `project-documentation-skill` : génération et mise à jour des
  chapitres depuis le code et le contexte, sans inventer.
- Policy `secrets-hygiene-policy` : aucun secret dans la documentation.
- Gabarit `troubleshooting-runbook-template` : mémo d'exploitation,
  complément du chapitre 16.
