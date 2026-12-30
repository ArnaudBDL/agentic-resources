---
name: wordpress-security-maintenance
description: sécuriser et maintenir un site WordPress dans la durée. utiliser pour les mises à jour du cœur, des thèmes et des plugins, la gestion des comptes et rôles, le durcissement, les sauvegardes testées, la surveillance et la réponse à incident.
---

# Sécurité et maintenance WordPress

## Objectif

Garder un site WordPress à jour, durci, sauvegardé et surveillé,
selon la convention WordPress de la bibliothèque
(`wordpress-convention`) et le socle de sécurité applicative
(`application-security-baseline-policy`).

Un WordPress non maintenu finit compromis : ce n'est pas une
hypothèse, c'est le mode de défaillance par défaut de la plateforme.
La maintenance est une responsabilité nommée, pas une tâche
occasionnelle.

## Entrées

Selon leur disponibilité :

- l'inventaire du site : versions du cœur, du thème, des plugins,
  de PHP et de la base ; hébergement et ses contraintes ;
- la liste des comptes administrateurs et des rôles utilisés ;
- l'état des sauvegardes et la date de la dernière restauration
  testée ;
- l'historique des incidents et des mises à jour.

## Instructions

### 1. Mises à jour

- **Cœur** : mises à jour de sécurité automatiques activées, ou
  appliquées sous 48 h. Mises à jour majeures : préproduction
  d'abord, sauvegarde avant, vérifications après.
- **Plugins et thème** : revue hebdomadaire des mises à jour
  disponibles ; appliquer par lots testés en préproduction, pas
  tout d'un coup en production un vendredi soir.
- Avant chaque lot : sauvegarde immédiate vérifiée. Après : pages
  types, connexion, formulaires critiques, journal d'erreurs.
- Plugin ou thème abandonné (pas de mise à jour depuis plus d'un an,
  incompatible avec la version courante, faille connue non corrigée) :
  remplacer ou retirer. Le conserver « parce qu'il marche encore »
  est une décision de risque à écrire et à faire valider.
- Supprimer les thèmes et plugins **inactifs** : du code présent sur
  le serveur est du code attaquable, même désactivé.
- Tenir le journal : quoi, quand, par qui, résultat, retour arrière
  éventuel. WP-CLI (`wp plugin list`, `wp core version`…) pour
  l'inventaire reproductible.

### 2. Comptes, rôles et authentification

- **Login = adresse e-mail unique**, en cohérence avec la convention
  d'authentification de la bibliothèque
  (`authentication-convention`) : chaque compte est créé avec une
  adresse e-mail réelle et unique, qui sert d'identifiant de
  connexion ; pas de compte générique partagé (« admin », « webmaster »
  utilisés par plusieurs personnes). WordPress accepte nativement
  l'e-mail comme identifiant ; le nom d'utilisateur technique créé à
  l'installation ne doit pas être un identifiant prévisible, et le
  compte d'installation initial est remplacé par des comptes nominatifs.
- **Moindre privilège** : administrateur uniquement pour qui en a
  réellement besoin ; éditeur, auteur, contributeur ou rôles maison
  pour les autres. Revue des comptes à chaque départ d'équipe et au
  moins trimestrielle : désactiver ou supprimer les comptes orphelins,
  réattribuer leurs contenus.
- **Mots de passe** : longs, uniques, gérés par un gestionnaire de
  mots de passe ; politique de robustesse imposée si l'outil le
  permet. Jamais de mot de passe transmis en clair par e-mail ou chat.
- **Double authentification (2FA)** pour tous les comptes
  administrateurs, et pour les éditeurs si le site est sensible.
- Limiter les tentatives de connexion (mécanisme d'hébergeur ou
  plugin dédié choisi et documenté) ; journaliser les connexions
  administrateur.
- Sessions : en cas de doute sur un compte, forcer la déconnexion de
  toutes ses sessions et régénérer les salts si le doute est large.

### 3. Durcissement

- `DISALLOW_FILE_EDIT` activé : pas d'éditeur de fichiers dans
  l'administration. Selon le contexte, `DISALLOW_FILE_MODS` en
  production si les mises à jour passent par le déploiement.
- Permissions fichiers minimales : fichiers en lecture seule pour le
  serveur web sauf `wp-content/uploads/` et les dossiers de cache ;
  jamais de `777`.
- `wp-config.php` hors dépôt, permissions restreintes, idéalement
  un niveau au-dessus de la racine web si l'hébergement le permet.
- Désactiver l'exécution PHP dans `wp-content/uploads/`.
- HTTPS partout, redirection forcée, en-têtes de sécurité au niveau
  serveur ou reverse-proxy (HSTS, `X-Content-Type-Options`,
  politique de référent…) sans casser l'éditeur de blocs.
- XML-RPC : désactivé ou restreint s'il n'est pas utilisé ; REST API
  : les routes publiques sont assumées et documentées, l'énumération
  des utilisateurs (`/wp-json/wp/v2/users`, `?author=1`) est limitée
  si elle expose des identifiants.
- Ne pas afficher la version de WordPress publiquement quand c'est
  évitable — hygiène de base, pas une protection en soi : la vraie
  protection reste la mise à jour.
- Formulaires publics : anti-spam et limitation de débit ; tout
  téléversement public est un risque à justifier.

### 4. Sauvegardes testées

- Automatiques, base **et** médias, stockées **hors** de
  l'hébergement de production, chiffrées si elles contiennent des
  données personnelles.
- Rétention définie selon l'activité du site (quotidiennes sur
  2 à 4 semaines, hebdomadaires sur 2 à 3 mois, par exemple) et
  écrite dans la documentation.
- **Restauration testée** sur un environnement vierge au moins une
  fois par trimestre : procédure suivie telle qu'écrite, durée
  mesurée, écarts corrigés dans la procédure.
- Sauvegarde manuelle immédiate avant toute opération risquée
  (mise à jour majeure, migration, changement d'hébergement).

### 5. Surveillance

- Disponibilité : contrôle externe de la page d'accueil et d'une
  page applicative, alerte à une personne nommée.
- Intégrité : surveillance des fichiers du cœur, du thème et des
  plugins (modifications inattendues = signal d'incident), journal
  des connexions et des actions d'administration.
- Erreurs : journal PHP relu régulièrement ; une erreur répétée est
  un bug ou une tentative, pas du bruit à ignorer.
- Veille : annonces de sécurité WordPress et des plugins installés
  suivies par le responsable de maintenance ; une faille critique
  sur un plugin installé déclenche la procédure de mise à jour
  d'urgence, pas la prochaine revue hebdomadaire.

### 6. Réponse à incident

En cas de compromission suspectée (contenu injecté, redirections,
compte inconnu, fichiers modifiés, alerte d'hébergeur) :

1. **Contenir** : passer le site en maintenance ou restreindre
   l'accès, changer les mots de passe administrateurs, régénérer les
   salts (invalide les sessions), révoquer les clés d'API exposées.
2. **Préserver** : copier journaux et fichiers suspects avant de
   nettoyer ; noter dates, heures et constats.
3. **Éradiquer** : réinstaller le cœur, le thème et les plugins
   depuis des sources propres aux versions connues ; ne pas
   « nettoyer » un fichier compromis ligne à ligne en production.
   La restauration d'une sauvegarde antérieure saine est souvent le
   chemin le plus sûr — d'où les sauvegardes testées.
4. **Vérifier** : comptes, rôles, tâches planifiées, options
   autoloadées suspectes, fichiers dans `uploads/`, utilisateurs de
   base de données, autres sites du même hébergement.
5. **Informer** : responsable du site, et si des données personnelles
   sont concernées, suivre les obligations légales applicables
   (notification dans les délais requis) — décision humaine, pas
   automatique.
6. **Apprendre** : cause racine écrite (plugin non mis à jour, mot de
   passe faible, hébergement partagé…), mesures correctives datées.

Aucune suppression de données ni restauration destructive sans
validation humaine (`human-in-the-loop-policy`).

### 7. Mémo anti-phishing pour les utilisateurs et administrateurs

Chaque utilisateur du site — administrateurs en premier — reçoit le
mémo anti-phishing de la bibliothèque
(`anti-phishing-memo-template`), adapté au site : adresse officielle
de connexion, ce que l'équipe ne demandera jamais (mot de passe,
code 2FA), comment vérifier un e-mail prétendument envoyé par le
site, et à qui signaler un message suspect.

Points propres à WordPress à y faire figurer :

- les e-mails légitimes du site (réinitialisation de mot de passe,
  notifications) viennent de l'adresse d'expéditeur documentée, et
  leurs liens pointent vers le domaine officiel du site ;
- ni WordPress, ni l'hébergeur, ni l'équipe ne demandent un mot de
  passe par e-mail ; toute demande de « vérification de compte »
  urgente est suspecte par défaut ;
- en cas de doute : ne pas cliquer, aller sur le site par son adresse
  habituelle, et signaler.

Le mémo est remis à la création du compte et rappelé lors des revues
de comptes.

## Rythme de maintenance de référence

| Fréquence | Actions |
|---|---|
| Continue | Mises à jour de sécurité du cœur, surveillance de disponibilité |
| Hebdomadaire | Revue et application des mises à jour plugins/thème, relecture du journal d'erreurs |
| Mensuelle | Inventaire versions et comptes, vérification des sauvegardes |
| Trimestrielle | Restauration testée, revue des rôles, revue des plugins abandonnés |
| Annuelle | Revue d'hébergement, PHP et base ; plan de montée de version |

Le rythme réel est adapté au site et écrit dans sa documentation ;
l'important est qu'il existe et qu'un responsable est nommé.

## Critères de fin

- Aucune mise à jour de sécurité en attente, aucun plugin abandonné
  non assumé par écrit, aucun compte administrateur orphelin.
- Sauvegarde récente existante et restauration testée datée.
- 2FA actif sur les comptes administrateurs, login par e-mail unique
  appliqué, mémo anti-phishing remis.
- Journal de maintenance à jour et responsable nommé.

## Limites

Ce skill ne remplace ni un audit de sécurité complet, ni les
obligations légales en cas de violation de données. Il ne décide pas
seul d'une restauration destructive ou d'une notification externe :
validation humaine requise.
