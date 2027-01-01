---
name: contact-and-business-validation
description: >
  Brancher la validation téléphone, adresse postale et TVA/numéro
  d'entreprise par pays dans un parcours (checkout, compte, B2B),
  quelle que soit la stack, avec des API et bibliothèques
  gratuites uniquement : libphonenumber, libaddressinput et bases
  officielles gratuites, python-stdnum et VIES. Suggestion
  d'adresse sans blocage définitif, E.164, autoliquidation
  seulement sur numéro vérifié. À utiliser dès qu'un formulaire
  recueille un téléphone, une adresse ou un numéro d'entreprise.
  / Wire phone, postal address and VAT/company-number validation
  by country into a journey, free APIs only, on any stack.
---

# Validation téléphone, adresse, TVA/entreprise — branchement

Statut : draft / experimental. Règles qui font foi :
`conventions/validation/contact-and-business-validation.md` —
non recopiées ici. Déclinaison par stack : skills
`php-contact-validation`, `node-contact-validation`,
`python-contact-validation`, `go-contact-validation`. Jeux de
tests par pays : `test-vectors-by-country.md` à côté de ce
fichier.

## Branchement dans un parcours

1. **Pays d'abord** : le pays choisi pilote le format du
   téléphone, les champs d'adresse et le format fiscal ; changer
   de pays revalide, sans perdre la saisie.
2. **Aide à la saisie** côté client (formatage, libellés par
   pays), **validation côté serveur toujours** : le client
   propose, le serveur décide.
3. **Téléphone** : analyse libphonenumber avec pays par défaut
   explicite, stockage E.164, type de ligne contrôlé si le canal
   exige un mobile.
4. **Adresse** : champs et code postal selon libaddressinput,
   cohérence code postal/localité si une base officielle gratuite
   couvre le pays ; **suggestion de correction sans blocage
   définitif**, adresse confirmée par l'utilisateur tracée.
5. **TVA/entreprise** : format et clé par pays, existence VIES
   pour la TVA UE avec statut « à revérifier » si le service est
   indisponible ; prix HT et autoliquidation seulement sur
   numéro vérifié ou procédure manuelle tracée.
6. **Messages** : dire quel niveau a échoué (format, plausibilité,
   existence) et quoi corriger, dans la langue de l'utilisateur ;
   jamais « adresse invalide » sans détail quand une suggestion
   existe.

## Vérification

- Jeux de tests par pays verts (valides et invalides), VIES
  simulé en test, aucun appel réel au registre en CI.
- Adresse suspecte : suggestion affichée, confirmation possible,
  décision tracée sur la commande.
- Aucun service payant dans la chaîne ; sources gratuites et
  dates de synchronisation documentées.
