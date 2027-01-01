---
name: contact-and-business-validation
description: Validation téléphone, adresse postale et TVA/numéro d'entreprise par pays, API gratuites uniquement, intégrée au socle
status: draft
maturity: experimental
---

# Validation téléphone, adresse et numéro d'entreprise

Ressource dédiée, séparée des ressources génériques préexistantes
(authentification, compte utilisateur, e-commerce) : elle les
sert par renvoi, elle ne s'y fusionne pas. Elle fait partie du
**socle** de la plateforme e-commerce (pas une extension), et
sert partout où un téléphone, une adresse ou un numéro
d'entreprise doit être contrôlé selon le pays.

**Règle non négociable : API et bibliothèques gratuites
uniquement.** Aucun service payant de validation n'est requis ni
proposé par défaut ; si un client impose un service payant, c'est
une extension nommée de son choix, hors de cette convention.

## Trois validations, trois niveaux

Chaque validation distingue, et l'interface le dit honnêtement :

1. **Format** : la donnée a la forme attendue pour le pays
   (longueur, préfixes, clé de contrôle quand elle existe).
2. **Plausibilité** : la donnée peut exister (plage attribuée,
   code postal cohérent avec la localité, numéro d'entreprise
   avec clé valide).
3. **Existence vérifiée** : seulement quand une source officielle
   gratuite le permet (registre TVA européen, bases postales
   officielles gratuites). Jamais promis quand la source ne le
   permet pas.

Validation **côté serveur toujours**, aide à la saisie côté
client (formatage au fil de la frappe) sans jamais faire foi.

## Téléphone par pays — libphonenumber

- Bibliothèque de référence : **libphonenumber** (métadonnées
  officielles des plans de numérotation) et ses portages
  maintenus par stack (voir skills par stack). Aucune regex
  maison par pays : les plans changent, la bibliothèque suit.
- Contrôles : analyse avec pays par défaut explicite, validité
  pour la région, type de ligne (mobile, fixe) quand la
  métadonnée le dit, normalisation en **format international
  E.164** pour le stockage, affichage national ou international
  selon le contexte.
- Un numéro valide au format n'est pas un numéro joignable : pas
  de promesse d'existence. Pour les canaux qui exigent un mobile
  (SMS, WhatsApp), le type de ligne est contrôlé et l'opt-in
  reste tracé séparément.

## Adresse postale par pays — libaddressinput et bases officielles

- Formats d'adresse par pays : **libaddressinput** (données de
  formatage et de validation par pays : champs requis, ordre,
  libellés, expression du code postal) et ses portages maintenus.
  Le formulaire s'adapte au pays choisi (champs, libellés,
  ordre), il n'impose pas un format unique à tous les pays.
- Cohérence code postal / localité : **bases officielles
  gratuites** quand elles existent pour le pays de vente
  (fichiers postaux publics, référentiels d'adresses ouverts),
  embarquées ou synchronisées périodiquement, source et date
  tracées. Hors pays couverts, on valide le format et on le dit.
- Au checkout : **suggestion sans blocage définitif** — une
  adresse suspecte est signalée avec une correction proposée,
  l'utilisateur peut confirmer son adresse telle quelle (il
  connaît son adresse mieux que la base) ; la décision et
  l'adresse confirmée sont tracées sur la commande. Validation
  d'adresse **activable en admin** pour la boutique.
- Normalisation pour la livraison : casse, abréviations et ordre
  selon le pays, sans réécrire le sens ; l'adresse d'origine
  saisie reste consultable.

## TVA et numéro d'entreprise par pays

- **Format et clé de contrôle par pays** : bibliothèque de
  référence **python-stdnum** (numéros TVA et d'entreprise de
  nombreux pays, clés de contrôle) et ses équivalents maintenus
  par stack ; aucune table de formats recopiée à la main dans le
  code applicatif.
- **Existence TVA intracommunautaire** : service officiel
  gratuit **VIES** (Commission européenne) pour vérifier qu'un
  numéro de TVA UE est actif et obtenir le nom/adresse associés
  quand le pays les renvoie. Appel côté serveur, délai et
  indisponibilité gérés (file de réessai, statut « à revérifier »
  visible en admin) : VIES en panne ne bloque ni l'inscription
  ni la commande, mais ne donne pas l'autoliquidation en silence.
- Usage e-commerce : client professionnel, prix HT et
  autoliquidation seulement avec un numéro **format valide et
  existence vérifiée** (ou procédure manuelle tracée en admin) ;
  numéro, date et résultat de la vérification conservés avec la
  commande/facture comme preuve.
- Hors UE : format et clé par pays quand la bibliothèque les
  couvre, registre officiel gratuit quand il existe ; sinon,
  contrôle de format seulement, dit comme tel.

## Déclinaisons par stack et jeux de tests

- Skills par stack, chacun dans son fichier dédié :
  `skills/validation/php-contact-validation/SKILL.md`,
  `skills/validation/node-contact-validation/SKILL.md`,
  `skills/validation/python-contact-validation/SKILL.md`,
  `skills/validation/go-contact-validation/SKILL.md`, plus le
  skill générique
  `skills/validation/contact-and-business-validation/SKILL.md`
  qui dit comment brancher les trois validations dans un
  parcours (checkout, compte, B2B).
- **Jeux de tests par pays** :
  `skills/validation/contact-and-business-validation/test-vectors-by-country.md`
  — numéros, adresses et numéros fiscaux fictifs ou réservés,
  cas valides et invalides par pays, VIES toujours simulé en
  test (jamais d'appel réel au registre dans la CI).

## Critères de validation

- Téléphone : numéro valide normalisé en E.164, numéro invalide
  pour le pays refusé avec un message clair, aucun plan de
  numérotation codé en dur hors bibliothèque.
- Adresse : formulaire adapté au pays, suggestion de correction
  sans blocage définitif, adresse confirmée tracée.
- TVA/entreprise : format et clé contrôlés par pays, existence
  VIES vérifiée ou statut « à revérifier » explicite, pas
  d'autoliquidation sur un numéro non vérifié.
- Aucun service payant dans la chaîne ; sources gratuites et
  dates de synchronisation tracées.
