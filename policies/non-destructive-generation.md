# Policy de génération non destructive

## Objectif

Garantir qu'aucune génération, complétion ou installation de
ressources ne détruit le travail existant d'un projet : on crée ce
qui manque, on préserve ce qui existe, on rapporte les deux.

Cette policy s'applique à toute ressource de la bibliothèque qui
écrit des fichiers dans un projet cible : initialisation de projet,
complétion depuis un profil, installation et synchronisation de
ressources agentiques, génération de documentation ou de gabarits.

## Règles

### 1. Ne jamais écraser un fichier existant

Lors d'une génération ou d'une complétion, un fichier déjà présent
dans le projet cible n'est **jamais** remplacé, tronqué ou
réécrit, même s'il diffère du gabarit, même s'il semble périmé,
même s'il est vide ou presque.

Un fichier existant peut contenir des personnalisations locales,
des décisions ou un travail en cours que l'agent ne voit pas.
L'écrasement silencieux est interdit ; il n'existe pas de mode
« régénérer par-dessus » par défaut.

### 2. Rapport créés / préservés

Toute génération se termine par un rapport explicite en deux
listes :

- **Créés** : les fichiers et dossiers effectivement écrits.
- **Préservés** : les fichiers qui existaient déjà et n'ont pas été
  touchés, avec, quand c'est utile, l'écart constaté par rapport
  au gabarit (par exemple « existe, diffère du gabarit, non
  modifié »).

Le rapport nomme aussi ce qui n'a **pas** été généré et pourquoi
(option non sélectionnée dans le profil, ressource manquante,
validation en attente). Ne jamais présenter une génération
partielle comme complète.

### 3. Ne générer que le nécessaire

Seuls les fichiers rendus nécessaires par le profil du projet et
son cadrage sont créés. Pas de dossiers « au cas où », pas de
sections entières générées par défaut (marque, réseaux sociaux,
lab, legacy…), pas de skills pour des technologies non
sélectionnées.

Le volume généré est une dette : chaque fichier créé promet une
responsabilité à tenir.

### 4. Complétion idempotente

Relancer la même génération ou complétion sur le même projet ne
produit aucun changement destructif et, à profil inchangé, aucun
changement du tout : tout est déjà là, tout est rapporté comme
préservé.

La complétion s'appuie sur l'état existant — en particulier le
profil machine du projet (`00-META/context/stack.yml`) quand il
existe — plutôt que de réinterroger l'humain ou de redéduire ce
qui est déjà écrit.

### 5. Exceptions uniquement avec validation humaine explicite

Écraser, remplacer ou supprimer un fichier existant n'est permis
que si l'humain l'a explicitement validé pour ce fichier ou ce
périmètre précis, selon `policies/human-in-the-loop.md`.

Une validation générique (« initialise ce projet », « fais le
nécessaire ») ne vaut pas autorisation d'écraser. En cas de doute,
préserver et signaler dans le rapport.

Quand une mise à jour d'une ressource installée entre en conflit
avec une personnalisation locale, la synchronisation préserve la
version locale et demande une décision ; elle ne tranche jamais
seule.

### 6. Écritures traçables

Les fichiers générés sont écrits de façon à pouvoir être relus,
comparés et versionnés : pas de secret dans un fichier généré, pas
de valeur inventée présentée comme un fait, les gabarits non
remplis se déclarent comme tels (TODO explicites plutôt que faux
contenu).

## Conséquences pratiques

- Un générateur qui ne sait pas distinguer « créer » et « écraser »
  n'est pas conforme à cette policy et ne doit pas être utilisé
  tel quel sur un projet existant.
- Un mode « première génération » qui écrase les documents gérés
  n'est acceptable que sur un dossier vide ou explicitement dédié,
  et doit être annoncé avant exécution.
- Le rapport créés/préservés fait partie du résultat attendu de
  l'agent d'initialisation et de l'installation de ressources ;
  son absence est un défaut de livraison.

## Validation

- Aucun fichier préexistant n'a été modifié sans validation
  explicite nommée.
- Le rapport distingue créés, préservés et non générés, avec
  raisons.
- Relancer la génération ne change rien (idempotence vérifiable).
- Le périmètre généré correspond au profil et au cadrage, sans
  surplus par défaut.
