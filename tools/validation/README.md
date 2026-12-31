---
name: resource-validation-tools
status: draft
maturity: experimental
---

# Outils de validation des ressources

> Statut : draft / experimental — procédure non testée en conditions réelles.
> Famille : `tools`. Ressource : `resource-validation-tools-template`.

## Objet

Décrire la procédure manuelle de validation d'une ressource de la
bibliothèque avant son intégration : cohérence du registry,
liens internes, recherches de contrôle (grep), format. Cette
ressource est un **gabarit de procédure** : elle ne contient et
n'ajoute **aucun script**, aucune CI, aucun outil exécutable au
dépôt de ressources. Les commandes citées sont des exemples de
vérifications ponctuelles lancées par un humain ou un agent,
pas un logiciel de maintenance.

## Quand valider

- À la création d'une ressource, avant proposition d'intégration.
- À la modification d'un chemin, d'un identifiant ou d'une
  dépendance.
- Avant une publication de la bibliothèque, en balayage complet.

## 1. Valider l'entrée registry

Pour chaque ressource nouvelle ou modifiée, vérifier :

- `id` unique, en kebab-case, terminé par le suffixe de sa
  famille (`-agent`, `-skill`, `-convention`, `-policy`,
  `-workflow`, `-schema`, `-template`).
- `name` lisible, `description` factuelle en anglais.
- `path` exact du fichier principal, existant sur le disque,
  en miroir de l'arborescence du dépôt.
- `tags`, `technologies`, `capabilities` en kebab-case,
  sans doublon, sans valeur inventée.
- `dependencies` : identifiants existants ou planifiés d'un lot
  antérieur ou égal, aucun cycle, aucune auto-référence.
- `status: draft` et `maturity: experimental` tant que la
  ressource n'a pas été éprouvée ; ne jamais gonfler la maturité.
- Le fichier d'entrées du lot est du YAML valide (analyse par un
  parseur YAML quelconque, lecture du résultat, pas de confiance
  aveugle).

## 2. Valider le fichier de la ressource

- Frontmatter conforme à la famille : skill (`name` = nom du
  dossier, description quoi + quand), agent (`name`,
  `description`, `tools` restreints, `user-invocable`, `status`,
  `maturity`, installation `.github/agents/<nom>.agent.md`,
  modes et limites), convention/workflow/policy (markdown
  structuré), template (README d'usage + squelette cohérent).
- Mention honnête du statut draft / non testé quand c'est le cas.
- Longueur raisonnable : spécifique et actionnable, ni coquille
  vide ni pavé ; les seuils du lot en cours font foi.
- Langue : ressource en français, description registry en anglais.
- Versions en placeholders (`<version>`) : aucune version figée
  qui vieillirait dans la ressource.
- Règles transverses respectées quand elles s'appliquent :
  architectures imposées, racine `.git`/`.ai`/`apps`/`docker`/
  `docs`, layouts vs composants partagés, SCSS par défaut,
  entité User (login e-mail unique, mémo anti-phishing, genre
  optionnel), GitFlow feature → `dev` → `main`, Conventional
  Commits/Comments, SemVer + changelog, MADR, ASVS/NIST selon
  projet, feu vert humain avant publication ou déploiement.

## 3. Valider les liens et références

- Chaque chemin cité dans la ressource existe, ou est annoncé
  comme planifié avec son identifiant.
- Chaque identifiant de ressource cité existe au registry ou
  dans les lots planifiés ; pas de référence à une ressource
  imaginaire présentée comme disponible.
- Les renvois entre ressources ne dupliquent pas le contenu :
  on pointe, on ne recopie pas (exemple : un processus qui
  renvoie au workflow de relecture existant).
- Les liens externes, s'il y en a, sont officiels et stables ;
  à défaut, les retirer plutôt que risquer un lien mort ou faux.

## 4. Recherches de contrôle (grep)

Lancer, sur le périmètre du lot, des recherches insensibles à la
casse et lire chaque résultat :

- **Noms interdits** : aucun projet, dépôt ou personne réelle
  cité dans une ressource commune ; la liste de contrôle du lot
  en cours fait foi, complétée par le bon sens.
- **Secrets** : motifs de clés, jetons, mots de passe, URL avec
  identifiants intégrés ; `.env.dist` à clés vides seulement.
  Un résultat positif bloque l'intégration jusqu'à correction,
  et la valeur n'est jamais recopiée dans un rapport.
- **Marqueurs de chantier** : TODO, FIXME, XXX relus un à un :
  assumés et datés, ou retirés. Les fichiers à retirer, vidés
  en n'y laissant que le repère unique de suppression
  (`TODO` + `: supprimer le fichier`), seul contenu, sont le
  seul cas attendu.
- **Incohérences** : ancien nom de la ressource, ancien chemin,
  identifiant renommé encore cité quelque part.

## 5. Rapport de validation

Le rapport, joint à la proposition d'intégration, indique :

- fichiers créés ou modifiés, avec leur taille ou nombre de lignes ;
- entrées registry proposées, par famille ;
- vérifications effectuées et leur résultat, y compris les
  recherches sans résultat ;
- points non vérifiés ou limites, dits explicitement ;
- confirmation qu'aucun push, aucune publication n'a été fait
  sans feu vert humain.

## Limites

- Procédure manuelle : elle dépend de la rigueur de qui l'applique.
  Si un jour un outillage est souhaité, il fera l'objet d'une
  demande explicite séparée ; cette ressource ne l'anticipe pas.
- Valider la forme ne valide pas le fond : une ressource peut
  être propre et fausse ; la relecture humaine reste requise.
