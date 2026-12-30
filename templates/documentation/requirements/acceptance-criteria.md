# Critères d'acceptation

> Gabarit à copier dans `docs/requirements/` du projet créé.
> Remplacer les exemples génériques, supprimer cette note.

## Conventions

- Un critère est **vérifiable** : un test, une manipulation ou
  une observation permet de dire oui ou non, sans interprétation.
- Format privilégié : « Étant donné <contexte>, quand <action>,
  alors <résultat observable>. »
- Identifiants stables `AC-01`, `AC-02`…, rattachés à un récit
  (`US-xx`) et cités par l'issue GitHub et les tests.
- Couvrir le chemin nominal, les refus attendus et les cas
  limites pertinents ; pas de critère redondant avec une
  convention déjà imposée, sauf rappel utile.
- Un critère non couvert en PR est signalé comme tel dans la
  description de la PR ; la relecture vérifie la couverture.

## Critères par récit

### US-01 — Créer un compte (exemple)

- **AC-01** : étant donné un visiteur, quand il s'inscrit avec
  une adresse e-mail valide et un mot de passe conforme, alors
  son compte est créé et il est connecté.
- **AC-02** : étant donné une adresse e-mail déjà utilisée, quand
  un visiteur tente de s'inscrire avec, alors l'inscription est
  refusée avec un message qui n'expose aucune donnée du compte
  existant.
- **AC-03** : étant donné un nouvel utilisateur sans mémo
  anti-phishing, quand il navigue connecté, alors une barre
  d'alerte l'invite à le renseigner dans son profil, sans
  bloquer l'usage ; une fois renseigné, les e-mails de
  l'application le retranscrivent à l'emplacement configuré.

### US-XX — <titre du récit>

- **AC-XX** : étant donné <contexte>, quand <action>, alors
  <résultat observable>.
- **AC-XX** : étant donné <contexte d'erreur>, quand <action>,
  alors <refus ou message attendu>.

## Critères transverses (à adapter au cadrage)

- **Navigation** : chaque page utilise les layouts prévus
  (header, top bar, sidebar, footer selon le gabarit retenu) et
  les composants partagés (modal, toast, alerte, accordéon) sans
  duplication locale.
- **Formulaires** : erreurs affichées près des champs, valeurs
  saisies conservées après un refus, envoi impossible à double.
- **Autorisations** : un utilisateur ne peut ni voir ni modifier
  les données d'un autre, vérifié côté serveur.
- **E-mails** : chaque e-mail de l'application retranscrit le
  mémo anti-phishing de son destinataire quand il est renseigné.
- **Accessibilité de base** : navigation au clavier, libellés de
  champs, contrastes suffisants sur les écrans du jalon.

## Suivi de couverture

| Critère | Récit | Issue | Test | État |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | #<n> | <nom du test> | à faire / couvert |

Mettre ce tableau à jour à la fusion dans `dev` ; un critère
« couvert » sans test ni vérification nommée est un mensonge,
le marquer « vérifié manuellement » avec la date le cas échéant.

## Critères abandonnés

| Id | Raison | Décision datée |
| --- | --- | --- |
| AC-XX | <raison> | <date> |

Ne pas effacer en silence un critère cité par une issue ou un
test : le marquer abandonné, puis nettoyer les références.
