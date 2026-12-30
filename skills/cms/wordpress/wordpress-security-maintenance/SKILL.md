---
name: wordpress-security-maintenance
description: "Sécuriser et maintenir un site WordPress dans la durée : veille vulnérabilités, mises à jour Composer ou automatiques arbitrées, Plugin Check, comptes (login e-mail unique, 2FA Two Factor, Application Passwords), sauvegardes RPO/RTO 3-2-1 restaurées et testées, surveillance, réponse à incident. / Secure and maintain a WordPress site over time: vulnerability watch, arbitrated Composer or automatic updates, Plugin Check, accounts (unique e-mail login, Two Factor 2FA, Application Passwords), RPO/RTO 3-2-1 backups with tested restores, monitoring, incident response."
---

# Sécurité et maintenance WordPress

## Objectif

Garder un site WordPress à jour, durci, sauvegardé et surveillé,
selon la convention WordPress de la bibliothèque
(`wordpress-convention`) et le socle transverse
(`application-security-baseline-policy`, niveau ASVS selon le projet).

Un WordPress non maintenu finit compromis : c'est le mode de
défaillance par défaut de la plateforme. La maintenance est une
responsabilité **nommée**, avec un rythme écrit, pas une tâche
occasionnelle.

## Entrées

- Inventaire : versions du cœur, du thème, des plugins, de PHP et de
  la base ; profil d'installation (Bedrock/Composer ou classique) ;
  hébergement et contraintes.
- Comptes administrateurs et rôles utilisés ; état des sauvegardes
  et date de la dernière restauration testée ; RPO/RTO du projet.
- Historique des incidents et des mises à jour ; niveau ASVS cible.

## Instructions

### 1. Veille vulnérabilités

- Suivre les annonces de sécurité du cœur et de **chaque plugin et
  thème installé** (flux officiels, base de vulnérabilités choisie et
  documentée, alertes de l'hébergeur). La veille a un responsable
  nommé et un canal d'alerte qui aboutit à une personne.
- Une faille critique ou activement exploitée sur un composant
  installé déclenche la procédure d'urgence (§2) immédiatement, pas
  à la prochaine revue hebdomadaire. Délais de correction alignés sur
  la baseline (CVSS/KEV, § baseline délais) et écrits dans
  `docs/maintenance.md`.
- Inventaire reproductible par WP-CLI (`wp core version`,
  `wp plugin list`, `wp theme list`) ou `composer.lock` selon le
  profil ; tout composant présent sur le serveur est dans
  l'inventaire, actif ou non.

### 2. Mises à jour — un seul mécanisme, arbitré

- **Profil Bedrock/Composer (défaut)** : mises à jour par Composer +
  déploiement, `DISALLOW_FILE_MODS=true` en production, auto-updates
  du cœur désactivées au profit du pipeline — à condition que le
  délai de correction soit tenu (sécurité du cœur sous 48 h, plus
  vite si exploitée). Sans pipeline réactif, ce profil est un risque,
  pas un durcissement.
- **Profil hébergement contraint sans pipeline** : mises à jour de
  sécurité automatiques du cœur **activées**, pas de
  `DISALLOW_FILE_MODS` qui les bloquerait.
- Dans les deux cas : majeures et plugins testés en préproduction
  d'abord, sauvegarde immédiate vérifiée avant, vérifications après
  (pages types, connexion, formulaires critiques, journal d'erreurs).
  Revue hebdomadaire des mises à jour disponibles ; lots testés,
  pas tout d'un coup en production un vendredi soir.
- Plugin/thème abandonné (pas de mise à jour depuis plus d'un an,
  incompatible, faille non corrigée) : remplacer ou retirer. Le
  conserver est une décision de risque écrite et validée.
- Supprimer les thèmes et plugins **inactifs** : du code présent est
  du code attaquable, même désactivé.
- **Plugin Check** avant livraison du code maison et après toute
  montée de version majeure ; avertissements traités ou assumés.
- Journal des mises à jour tenu : quoi, quand, par qui, résultat,
  retour arrière éventuel.

### 3. Comptes, rôles et authentification

- **Login = adresse e-mail unique** (`authentication-convention`) :
  comptes nominatifs créés avec une adresse e-mail réelle et unique
  servant d'identifiant ; pas de compte générique partagé ;
  l'identifiant d'installation prévisible, s'il existe, est remplacé.
- **Moindre privilège** : administrateur uniquement pour qui en a
  besoin ; revue des comptes à chaque départ et au moins
  trimestrielle ; comptes orphelins désactivés/supprimés, contenus
  réattribués.
- **2FA** pour tous les administrateurs (éditeurs si site sensible)
  via le plugin **Two Factor** ; passkeys/WebAuthn quand
  l'écosystème le permet. Mots de passe longs, uniques, gestionnaire
  de mots de passe ; jamais transmis en clair.
- **Application Passwords** : inventoriés, un par service, révoqués
  dès qu'un usage cesse ; désactivés si aucun usage ne les justifie.
- Limitation des tentatives de connexion, journal des connexions
  administrateur ; en cas de doute : déconnexion forcée des sessions,
  régénération des salts si le doute est large.
- Si l'inscription publique est ouverte : formulaire léger, champs
  selon l'application ; champ **genre optionnel** seulement si la
  finalité le justifie (femme / homme / non-binaire / autre / je
  préfère ne pas répondre). Les e-mails du site portent le **mémo
  anti-phishing** du champ User selon la convention dédiée —
  administrateurs en premier (référencé ici, détaillé là-bas).

### 4. Durcissement

- `DISALLOW_FILE_EDIT=true` partout ; `DISALLOW_FILE_MODS` selon
  l'arbitrage du §2. Permissions fichiers minimales, jamais de `777` ;
  `wp-config.php`/`.env` hors dépôt et, si possible, hors racine web.
- Exécution PHP désactivée dans `uploads/` ; HTTPS partout avec
  redirection forcée ; en-têtes de sécurité au niveau serveur/
  reverse-proxy sans casser l'éditeur de blocs.
- XML-RPC désactivé ou restreint s'il n'est pas utilisé ; routes REST
  publiques assumées et documentées ; énumération des utilisateurs
  limitée si elle expose des identifiants.
- Préproduction en **`noindex`** (et accès restreint si données
  réelles), revérifié après chaque synchronisation de base.
- Production : `DISABLE_WP_CRON=true` + cron système WP-CLI ;
  options autoloadées et cache objet surveillés (performance =
  disponibilité).
- Ne pas afficher la version publiquement quand c'est évitable —
  hygiène de base, pas une protection : la vraie protection est la
  mise à jour.

### 5. Sauvegardes testées, en contrat RPO/RTO

- **RPO/RTO chiffrés par projet** (perte de données max, délai de
  remise en service) écrits dans `docs/maintenance.md` ; la fréquence
  des sauvegardes découle du RPO.
- Règle **3-2-1** : 3 copies, 2 emplacements/supports, 1 hors site.
  Base **et** médias, chiffrées si données personnelles, rétention
  définie selon l'activité.
- **Restauration testée** sur environnement vierge au moins une fois
  par trimestre : procédure suivie telle qu'écrite, durée mesurée et
  comparée au RTO, écarts corrigés dans la procédure.
- Sauvegarde manuelle immédiate et vérifiée avant toute opération
  risquée. Une sauvegarde non testée n'existe pas.

### 6. Surveillance

- Disponibilité : contrôle externe de la page d'accueil et d'une page
  applicative, alerte à une personne nommée.
- Intégrité : modifications inattendues des fichiers du cœur, du
  thème, des plugins = signal d'incident ; journal des connexions et
  actions d'administration relu.
- Erreurs PHP relues régulièrement : une erreur répétée est un bug
  ou une tentative, pas du bruit.
- Veille vulnérabilités (§1) branchée sur la même alerte.

### 7. Réponse à incident

En cas de compromission suspectée (contenu injecté, redirections,
compte inconnu, fichiers modifiés, alerte d'hébergeur) :

1. **Contenir** : maintenance ou accès restreint, mots de passe
   administrateurs changés, salts régénérés, Application Passwords
   et clés d'API exposées révoqués.
2. **Préserver** : journaux et fichiers suspects copiés avant
   nettoyage ; dates, heures, constats notés.
3. **Éradiquer** : réinstaller cœur, thème et plugins depuis des
   sources propres aux versions connues (Composer/WP-CLI) ; ne pas
   « nettoyer » un fichier compromis ligne à ligne en production.
   Restaurer une sauvegarde antérieure saine est souvent le chemin
   le plus sûr.
4. **Vérifier** : comptes, rôles, tâches planifiées, options
   autoloadées suspectes, fichiers dans `uploads/`, utilisateurs de
   base, autres sites du même hébergement.
5. **Informer** : responsable du site ; données personnelles
   concernées → obligations légales applicables (délais RGPD),
   décision humaine, pas automatique.
6. **Apprendre** : cause racine écrite, mesures correctives datées,
   mémo anti-phishing et veille ajustés si les utilisateurs ont été
   ciblés.

Aucune suppression de données ni restauration destructive sans
validation humaine (`human-in-the-loop-policy`).

## Rythme de maintenance de référence

| Fréquence | Actions |
|---|---|
| Continue | Veille vulnérabilités, surveillance de disponibilité, mises à jour de sécurité selon le mécanisme arbitré |
| Hebdomadaire | Revue et application des mises à jour plugins/thème, relecture du journal d'erreurs |
| Mensuelle | Inventaire versions et comptes, vérification des sauvegardes, Application Passwords |
| Trimestrielle | Restauration testée (durée vs RTO), revue des rôles, plugins abandonnés, Plugin Check |
| Annuelle | Revue d'hébergement, PHP et base ; plan de montée de version ; RPO/RTO réexaminés |

Le rythme réel est adapté au site et écrit dans sa documentation ;
l'important est qu'il existe et qu'un responsable est nommé.

## Critères de fin

- Aucune mise à jour de sécurité en attente au-delà du délai écrit,
  aucun plugin abandonné non assumé, aucun compte orphelin.
- Sauvegarde récente conforme au RPO et restauration testée datée,
  durée compatible avec le RTO.
- 2FA actif sur les administrateurs, login e-mail unique appliqué,
  mémo anti-phishing référencé et effectif dans les e-mails.
- Journal de maintenance à jour, responsable nommé, mécanisme de
  mise à jour arbitré et écrit.

## Limites

Ne remplace ni un audit de sécurité complet, ni les obligations
légales en cas de violation de données. Ne décide seul ni d'une
restauration destructive, ni d'une notification externe : validation
humaine requise.
