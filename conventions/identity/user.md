---
name: user
description: User Identity Conventions
status: draft
maturity: experimental
---

# User Identity Conventions

## 1. Objectif

Ce document définit les conventions communes de modélisation
des comptes utilisateurs.

Il s'applique aux projets qui adoptent les conventions
du dépôt `agentic-resources`.

Ces règles sont indépendantes :

- Du langage de programmation.
- Du framework.
- Du système de gestion de base de données.
- Du mécanisme d'authentification.

Les agents IA doivent appliquer ces conventions lors de la
conception, de la création ou de la modification d'un modèle
utilisateur.

## 2. Principes généraux

Tout compte utilisateur doit posséder :

- Un identifiant technique unique et stable.
- Une adresse email obligatoire et unique.
- Un champ anti-phishing.
- Un champ représentant le genre de l'utilisateur, optionnel
  et nullable selon l'application (voir section 6) : il n'est
  pas obligatoire dans le modèle.
- Un statut de compte.
- Des informations de création et de modification.

Les règles spécifiques à un projet peuvent compléter ce modèle.

Toute exception aux règles obligatoires doit être explicitement
validée par le responsable du projet.

## 3. Identifiant technique

Chaque utilisateur doit posséder un identifiant technique
indépendant de ses informations personnelles.

Nom du champ :

`id`

Règles :

- Obligatoire.
- Unique.
- Non modifiable après création.
- Utilisé pour les relations entre entités.
- Ne doit pas dépendre de l'adresse email.

Privilégier un UUID lorsque cela est compatible avec
l'architecture du projet.

L'identifiant technique ne doit pas être utilisé comme
identifiant de connexion.

## 4. Adresse email

Nom du champ :

`email`

L'adresse email constitue l'identifiant de connexion
obligatoire de l'utilisateur.

Règles :

- Obligatoire.
- Unique.
- Non vide.
- Format email valide.
- Normalisation cohérente.
- Vérification de propriété avant activation complète du compte.

Aucun autre identifiant de connexion ne doit être introduit
sans exception explicitement validée.

En particulier :

- Pas de connexion par username.
- Pas de connexion par numéro de téléphone.
- Pas de connexion par identifiant technique.

### 4.1 Normalisation

Les agents doivent définir une stratégie de normalisation
compatible avec le système d'authentification.

Ne pas appliquer automatiquement de transformations propres
à certains fournisseurs, comme la suppression des points
dans les adresses Gmail.

La stratégie doit garantir une recherche et une unicité
cohérentes des adresses email.

### 4.2 Modification de l'email

La modification de l'adresse email doit :

1. Nécessiter une authentification appropriée.
2. Vérifier la nouvelle adresse.
3. Contrôler son unicité.
4. Préserver l'identifiant technique.
5. Invalider ou réévaluer les sessions selon la politique
   de sécurité applicable.
6. Être enregistrée dans les journaux d'audit si disponibles.

## 5. Champ anti-phishing

Nom du champ :

`anti_phishing_memo`

Chaque compte utilisateur dispose d'un champ texte
« mémo anti-phishing » : un terme que seul l'utilisateur
connaît, renseigné dans son espace profil une fois identifié
(pas à l'inscription, sauf cas particulier), retranscrit dans
chaque e-mail sortant. Conception complète :
`conventions/identity/anti-phishing-memo.md`.

### 5.1 Objectif

La phrase anti-phishing constitue un élément de reconnaissance
personnalisé pouvant être utilisé dans certaines communications
ou interfaces authentifiées.

Elle ne constitue pas un facteur d'authentification.

Elle ne doit jamais remplacer :

- Le mot de passe.
- L'authentification multifacteur.
- La vérification de l'origine du site.
- Les mécanismes de protection contre le phishing.

### 5.2 Règles

Le champ doit :

- Être associé à un utilisateur unique.
- Être modifiable par l'utilisateur authentifié.
- Être limité en longueur.
- Être protégé contre les injections et l'affichage HTML non sécurisé.
- Ne pas contenir de secrets d'authentification.

La phrase ne doit pas être affichée sur une page publique
après la simple saisie d'une adresse email.

### 5.3 Initialisation

Le champ doit exister dès la création du compte.

Sa valeur peut être initialement vide.

Le champ est visible dans l'espace profil, avec une barre
d'alerte sympathique tant qu'il n'est pas renseigné.
L'inscription reste légère : e-mail et mot de passe par défaut,
autres champs seulement si l'application en a besoin. Quels champs
le formulaire de création de compte demande (et lesquels sont
obligatoires) est une **question obligatoire à l'initialisation**
dès qu'il y a des comptes : jamais tranchée en silence.

### 5.4 Confidentialité

La phrase anti-phishing ne doit pas être considérée
comme une information secrète permettant d'authentifier
l'utilisateur.

Son affichage doit néanmoins être limité aux contextes
appropriés afin d'éviter toute divulgation inutile.

## 6. Genre de l'utilisateur

Nom du champ :

`gender`

Selon l'application, le formulaire d'enregistrement / création
de compte peut proposer un champ de genre, pour que la personne
précise son genre. Il est **optionnel et selon l'application**,
au même titre que nom, date de naissance, adresse ou téléphone :
seulement si besoin, jamais pour alourdir l'inscription. Quand
l'application le propose, le modèle prévoit le champ ci-dessous.

### 6.1 Règles

- Le champ est présent dans le modèle quand l'application propose la collecte ; sinon il n'est pas collecté.
- Sa valeur doit être contrôlée.
- L'utilisateur doit pouvoir modifier sa déclaration.
- Aucune valeur ne doit être déduite du prénom, du nom
  ou de l'apparence.
- Aucune valeur ne doit être attribuée arbitrairement.

### 6.2 Valeurs

Les valeurs autorisées doivent être définies explicitement.

Proposition de référence :

| Valeur | Signification |
|---|---|
| `female` | Femme |
| `male` | Homme |
| `non_binary` | Non-binaire |
| `other` | Autre |
| `prefer_not_to_say` | Je préfère ne pas répondre |

Le champ peut être complété par :

`gender_description`

Ce champ permet de conserver une description libre
lorsque `gender` vaut `other`, si l'application propose une précision libre.

### 6.3 Caractère obligatoire

La collecte est optionnelle et selon l'application : ne pas se
limiter au classique homme / femme / ne renseigne pas, proposer
la liste de référence ci-dessus quand le champ est présent.

Quand le champ est présent dans le modèle, il est explicitement
**nullable** : l'absence de réponse vaut `null`, ce qui est
distinct de la valeur `prefer_not_to_say` (réponse explicite de
l'utilisateur). Aucune valeur par défaut ne doit être attribuée
à la création du compte.

La collecte d'une déclaration personnelle ne doit pas
être imposée sans justification fonctionnelle ou légale.

Si le projet exige une valeur non nulle, utiliser une option
comme `prefer_not_to_say` plutôt que d'inventer une déclaration.

### 6.4 Protection des données

Le genre constitue une donnée personnelle.

Les agents doivent :

- Vérifier la nécessité de sa collecte.
- Limiter son utilisation aux finalités définies.
- Restreindre les accès lorsque nécessaire.
- Prévoir sa modification.
- Respecter les obligations applicables de protection des données.

## 7. Statut du compte

Nom du champ :

`status`

Tout compte utilisateur doit disposer d'un statut.

Valeurs recommandées :

| Valeur | Signification |
|---|---|
| `pending` | Compte créé, activation incomplète |
| `active` | Compte actif |
| `locked` | Compte temporairement verrouillé |
| `disabled` | Compte désactivé |

Règles :

- Valeurs explicitement contrôlées.
- Valeur initiale adaptée au processus d'inscription.
- Transitions de statut encadrées.
- Aucun accès accordé à un compte désactivé.
- Les restrictions des comptes verrouillés doivent être appliquées
  par le système d'authentification.

## 8. Horodatages

Champs communs :

- `created_at`
- `updated_at`

Règles :

- `created_at` : date de création du compte.
- `updated_at` : date de dernière modification.
- Utiliser une représentation cohérente.
- Privilégier UTC pour le stockage.
- Définir la précision des horodatages.
- Ne pas dépendre du fuseau horaire du serveur.

Champs supplémentaires possibles :

- `email_verified_at`
- `last_login_at`
- `disabled_at`
- `deleted_at`

Ces champs doivent être ajoutés selon les besoins du projet.

## 9. Modèle utilisateur de référence

Le modèle logique minimal comprend :

| Champ | Obligatoire dans le modèle | Règle |
|---|---|---|
| `id` | Oui | Identifiant technique unique |
| `email` | Oui | Identifiant de connexion unique |
| `anti_phishing_memo` | Oui | Valeur initialement vide autorisée |
| `gender` | Non | Optionnel et nullable selon l'application ; déclaration contrôlée quand il est présent |
| `status` | Oui | Statut contrôlé |
| `created_at` | Oui | Date de création |
| `updated_at` | Oui | Date de modification |

Champs complémentaires possibles :

- `first_name`
- `last_name`
- `display_name`
- `locale`
- `timezone`
- `email_verified_at`
- `last_login_at`
- `gender_description`

Ce modèle constitue une base commune.

Il ne définit pas à lui seul les mécanismes d'authentification,
de gestion des rôles ou de stockage des identifiants sensibles.

## 10. Relations avec les autres entités

Les relations entre utilisateurs et autres entités doivent
utiliser l'identifiant technique `id`.

Exemples :

- Auteur d'un contenu.
- Propriétaire d'une ressource.
- Créateur d'un enregistrement.
- Responsable d'une modification.
- Attribution d'un rôle.

Ne pas utiliser l'adresse email comme clé étrangère.

Une modification de l'email ne doit pas affecter
les relations métier existantes.

## 11. Authentification et sécurité

Les règles détaillées d'authentification vivent dans
`conventions/identity/authentication.md` et, pour le mémo,
`conventions/identity/anti-phishing-memo.md`. Le login est
l'adresse e-mail unique, quelle que soit la stack. La
déclinaison concrète du modèle en Symfony et en Node est
décrite dans
`conventions/identity/user-entity-symfony-node.md`.

Le modèle utilisateur ne doit pas imposer directement
une méthode particulière de stockage des credentials.

Les informations sensibles doivent être gérées selon
l'architecture de sécurité du projet.

Ne jamais stocker de mot de passe en clair.

## 12. Application par les agents IA

Lorsqu'un agent crée ou modifie un modèle utilisateur :

1. Lire les présentes conventions.
2. Lire les conventions d'authentification applicables,
   lorsqu'elles existent (voir section 11).
3. Examiner le modèle existant.
4. Identifier les contraintes du projet.
5. Vérifier la présence des champs obligatoires.
6. Vérifier l'unicité de l'email.
7. Vérifier la séparation entre identifiant technique
   et identifiant de connexion.
8. Vérifier les règles de protection des données.
9. Générer les modèles, schémas et validations nécessaires.
10. Tester les contraintes applicables.

Les agents doivent signaler :

- Tout champ obligatoire manquant.
- Toute contradiction avec une convention existante.
- Toute ambiguïté concernant les valeurs autorisées.
- Toute incompatibilité technique.
- Toute collecte de données personnelles insuffisamment justifiée.

Ne pas modifier automatiquement un modèle existant
sans analyser les conséquences sur les données.

## 13. Validation

Avant de livrer une implémentation :

- Vérifier l'unicité de l'email.
- Vérifier les règles de normalisation.
- Vérifier les contraintes des champs obligatoires.
- Vérifier les valeurs autorisées pour `gender`.
- Vérifier les transitions de statut.
- Vérifier la gestion de la phrase anti-phishing.
- Vérifier les relations utilisant l'identifiant technique.
- Vérifier la compatibilité avec le système d'authentification.
- Vérifier la protection des données personnelles.

Les tests doivent couvrir les valeurs invalides,
les doublons et les cas limites.

## 14. Évolution des conventions

Ces conventions sont maintenues dans `agentic-resources`.

Toute modification doit :

- Être documentée.
- Préserver autant que possible la compatibilité.
- Tenir compte des données existantes.
- Prévoir une migration si nécessaire.
- Éviter les changements structurels non demandés.

Les projets existants ne doivent pas être modifiés
automatiquement lors d'une évolution de ces conventions.

## Genre et mot de passe

Genre optionnel : femme, homme, non-binaire, autre (**champ libre si « autre »**), je préfère ne pas répondre. Indicateur de force de mot de passe à l'inscription et à la réinitialisation, côté client (type zxcvbn, jauge + libellé, modèle https://bitwarden.com/password-strength/), jamais d'envoi à un tiers. Hachage Argon2id si la stack le permet, bcrypt en écart tracé sinon.
