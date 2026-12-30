# 01 — Accès à l'application

## Objet

Ce chapitre dit comment on accède à l'application dans chaque environnement : adresses publiques, authentification, comptes de démonstration éventuels et restrictions. Il ne contient aucun secret ni compte réel.

## Environnements et adresses

| Environnement | Adresse publique | Usage |
|---|---|---|
| [développement local] | [adresse locale générique] | [développement] |
| [recette] | [adresse publique de recette] | [validation] |
| [production] | [adresse publique] | [usage réel] |
Question guide : chaque environnement cité ici existe-t-il dans le chapitre 07 ?

## Authentification

- Mode d'authentification : [identifiant, fournisseur d'identité, SSO…]
- Rôles existants : [liste des rôles et de leurs droits en résumé]
- Création de compte : [libre, sur invitation, par un administrateur…]
- Récupération d'accès : [procédure prévue pour l'utilisateur]

## Comptes de démonstration

- [Rôle de démonstration] : obtention auprès de [canal], jamais de mot de passe écrit ici.
- Si aucun compte de démonstration n'existe, le dire explicitement.
Question guide : ces comptes sont-ils désactivés ou restreints en production ?

## Restrictions d'accès

- [Restriction réseau, liste d'autorisation, accès réservé à certains rôles…]
- [Environnements protégés et par quel moyen, sans valeur sensible]
- Qui accorde un accès, et sous quel délai : [rôle responsable]

## Notes

- [Particularités d'accès : navigateur recommandé, langue, fuseau horaire…]
- [Points à confirmer]

## Bonnes pratiques

- Documenter les rôles et les canaux d'obtention, jamais les identifiants réels ni les mots de passe.
- Signaler toute restriction qui surprendrait un nouvel arrivant (accès sur demande, délai, prérequis).
- Vérifier ce chapitre à chaque changement d'adresse ou de mode d'authentification.

## Références

- Chapitre 07 — Environnements
- Chapitre 12 — Sécurité
- Policy `secrets-hygiene-policy`
