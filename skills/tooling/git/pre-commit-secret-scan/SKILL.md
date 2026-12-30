---
name: pre-commit-secret-scan
description: détecter les secrets avant chaque commit et bloquer le commit en cas de trouvaille. utiliser avant tout commit ou push, à l'initialisation d'un projet et lors d'un audit de dépôt.
---

# Pre-Commit Secret Scan

## Objectif

Empêcher qu'un secret réel entre dans l'historique Git en contrôlant
les changements avant le commit, et signaler toute exposition déjà
présente dans le dépôt.

Ce skill applique la policy d'hygiène des secrets
(`policies/security/secrets-hygiene.md`). Il ne corrige jamais seul
une exposition : rotation et purge relèvent d'un arbitrage humain.

## Entrées

Selon le projet :

- l'état Git : fichiers indexés, différences et historique ;
- le `.gitignore` et les fichiers d'exemple (`.env.example`, `*-sample.*`) ;
- les outils de scan disponibles (gitleaks, trufflehog, secret scanning
  de la plateforme) ;
- la liste blanche éventuelle du scanner et ses justifications ;
- les policies de sécurité applicables.

## Instructions

### 1. Examiner ce qui va être commité

- Lister les fichiers indexés et lire la différence indexée.
- Repérer les fichiers à risque par leur nom : `.env` réels,
  `*.htpasswd*`, clés privées (`*.pem`, `*.key`, `id_*`),
  configurations réelles (`database.php`, `config.local.*`),
  répertoires `secrets/`.
- Vérifier que ces fichiers sont couverts par le `.gitignore`
  et qu'un fichier d'exemple sans valeur réelle existe.

### 2. Scanner le contenu

- Utiliser l'outil de scan du projet lorsqu'il existe
  (par exemple `gitleaks protect --staged` avant commit,
  `gitleaks detect` pour l'historique complet).
- À défaut d'outil, rechercher les motifs à risque dans la
  différence : affectations `password`, `secret`, `token`, `api_key`,
  en-têtes de clés privées, chaînes de connexion avec identifiants,
  identifiants en clair dans la documentation et les commentaires,
  y compris les commentaires HTML.
- Inclure la documentation et les README dans le périmètre :
  un secret en commentaire est un secret exposé.

### 3. Qualifier les trouvailles

- Distinguer valeur réelle et valeur fictive explicite
  (`change-me`, `example`, placeholder documenté).
- Ne jamais recopier la valeur d'un secret dans le rapport :
  nommer le fichier, la ligne et le type de secret suffisent.
- En cas de doute, traiter la trouvaille comme réelle et demander
  un arbitrage humain plutôt que de la classer en faux positif.

### 4. Bloquer et signaler

- Si un secret réel est dans les changements indexés : ne pas committer,
  retirer le fichier ou la valeur, corriger le `.gitignore`,
  puis rescanner.
- Si un secret est déjà dans l'historique : signaler, proposer rotation
  puis purge, et attendre la décision humaine. La suppression du fichier
  seul ne corrige rien.
- Ne jamais contourner un blocage du scanner ou de la plateforme
  (push protection) sans arbitrage humain explicite.

### 5. Installer le contrôle dans le projet

- À l'initialisation d'un projet, mettre en place le hook pré-commit
  ou l'équivalent de la stack, et activer le secret scanning de la
  plateforme lorsque c'est possible.
- Documenter la commande de scan dans le README ou la documentation
  du projet, sans aucun exemple de valeur réelle.
- Toute exception en liste blanche doit être justifiée par écrit
  et validée humainement.

## Contraintes

- Ne jamais afficher, copier ou transmettre la valeur d'un secret.
- Ne pas lancer de rotation, de purge d'historique ou de réécriture
  de commits sans autorisation explicite.
- Ne pas déclarer un dépôt « propre » sur la seule base du scan des
  changements indexés : l'historique peut contenir d'anciennes fuites.
- Respecter la policy d'hygiène des secrets applicable.

## Résultat attendu

- Aucun secret réel dans les changements commités.
- Trouvailles rapportées par fichier et type, sans valeurs.
- `.gitignore` et fichiers d'exemple à jour.
- Contrôle pré-commit installé ou commande de scan documentée.
- Expositions historiques signalées avec proposition de rotation.
