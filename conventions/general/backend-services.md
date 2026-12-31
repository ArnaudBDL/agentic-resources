---
name: backend-services
description: Socle back imposé — miniatures/variantes d'upload, file de tâches et cron applicatif, journal d'audit, sauvegardes hors serveur, PDF à la volée, API publique/webhooks, recherche plein texte base d'abord.
status: draft
maturity: experimental
---

# Convention — Services back (socle imposé)

S'applique dès qu'il y a un serveur applicatif. Authentification
(2FA TOTP, Google/Apple, rate limit) : voir
`conventions/identity/authentication.md`, source unique.

## 1. Uploads : miniatures et variantes

- À l'upload d'une image : **génération des miniatures/variantes**
  alimentant le `srcset` front (voir `frontend-experience.md`
  §8), **original conservé**, **tailles configurables par usage**
  (vignette, carte, pleine largeur…), conversion **WebP/AVIF**
  quand la stack le permet, repli format d'origine.
- Génération en tâche de fond si elle peut durer (§2), jamais
  bloquante pour l'utilisateur sans retour d'état.
- **Sécurité des uploads** : type **vérifié côté serveur**
  (contenu réel, pas seulement l'extension ni le type déclaré),
  liste blanche par usage, taille bornée, nom de fichier
  régénéré (jamais le nom fourni tel quel dans un chemin).
  Un upload n'est **jamais exécutable** : pas d'interprétation
  par le serveur, pas de script servi depuis le dossier
  d'uploads, en-têtes de téléchargement sûrs.
  Servi depuis un **chemin ou un domaine isolé** de
  l'application (sous-domaine ou préfixe dédié, cookies de
  session non partagés) pour qu'un fichier hostile ne puisse
  ni usurper l'origine ni lire la session.

## 2. File de tâches et cron applicatif

- **File de tâches persistante** (survit aux redémarrages) pour
  tout travail différé : e-mails, miniatures, relances…
- **Cron applicatif déclaré en configuration** (déclarative,
  versionnée), pas de crontab éparpillée non documentée.
- **Réessais à délai croissant**, nombre borné ; **échecs
  visibles dans l'admin** (liste, détail, relance manuelle),
  jamais d'échec silencieux.

## 3. Journal d'audit

- **Actions sensibles journalisées** : connexions, changements
  de droits/rôles, suppressions, paiements, changements de
  configuration sensibles.
- **Consultable dans l'admin**, **non modifiable depuis l'UI**,
  **rétention configurable**.

## 4. Sauvegardes

- **Quotidiennes** : base de données **et** uploads, archive
  **compressée** (zip ou tar.gz), **rétention configurable**.
- **Copie hors du serveur de production** obligatoire ;
  destinations par **adaptateurs** : Dropbox, FTP, Google
  Drive, S3 (choix et identifiants par l'environnement, jamais
  versionnés).
- **Restauration testée régulièrement** : une sauvegarde jamais
  restaurée n'est pas une sauvegarde ; procédure documentée.
- **Chiffrée avant tout envoi vers une destination externe** :
  l'archive part chiffrée (clé ou phrase de passe forte), la
  **clé est conservée séparément** de la destination (jamais
  dans le même compte/dossier que les archives, jamais
  versionnée) ; perdre la clé = perdre les sauvegardes, sa
  sauvegarde propre fait partie de la procédure de restauration
  testée. Une destination compromise seule ne doit rien livrer
  de lisible.

## 5. PDF (factures et documents)

- Mêmes **gabarits que le web** (même source de mise en page).
- **Génération à la volée depuis les données figées à
  l'émission** (montants, lignes, mentions tels qu'émis, même
  si les données courantes ont changé depuis).
- **Pas de conservation du fichier sur le serveur** : cache
  seulement, supprimable à tout moment sans perte.
- Archivage légal **optionnel** vers une destination de
  sauvegarde (§4) si le projet l'exige.

## 6. API publique et webhooks sortants

- Question d'initialisation (BOOTSTRAP question « API publique et/ou API admin »), **défaut
  non** pour les deux ; webhooks proposés avec l'API si oui.
- API si oui : **versionnée dans l'URL** (`/api/v1/…`), **clés
  par compte à droits limités**, **documentation générée**
  (OpenAPI), **rate limit par clé**.
- Webhooks si oui : **signés** (secret par destinataire,
  vérification documentée), **réessais à délai croissant**,
  **journal dans l'admin** (envois, réponses, échecs, relance).

## 7. Recherche plein texte

- **Index de la base d'abord** (MariaDB, PostgreSQL…) : pas de
  moteur supplémentaire par défaut.
- Moteur dédié type **Meilisearch seulement si** le volume ou
  la tolérance aux fautes l'exige ; question d'initialisation
  si gros contenu (BOOTSTRAP question « Recherche »).

## Clause sans objet

Serveur applicatif uniquement ; sans objet statique sans back,
CLI, bibliothèque. API publique et webhooks restent des
options demandées, jamais imposées ; le reste (§1 à §5, §7)
est le socle dès que la fonction correspondante existe
(uploads, comptes, paiements, contenu cherchable).
