---
name: node-contact-validation
description: >
  Validation téléphone, adresse postale et TVA/numéro d'entreprise
  par pays en Node.js / TypeScript, API et bibliothèques gratuites uniquement :
  libphonenumber, libaddressinput et bases officielles gratuites,
  formats et clés par pays, VIES pour l'existence TVA UE.
  Déclinaison Node.js / TypeScript de la convention de validation ; à utiliser
  dès qu'un formulaire Node.js / TypeScript recueille un téléphone, une adresse
  ou un numéro d'entreprise. / Phone, postal address and
  VAT/company-number validation by country in Node.js / TypeScript, free APIs
  only.
---

# Validation téléphone, adresse, TVA/entreprise — Node.js / TypeScript

Statut : draft / experimental. Règles qui font foi :
`conventions/validation/contact-and-business-validation.md` ;
branchement dans un parcours : skill
`contact-and-business-validation` ; jeux de tests par pays :
`skills/validation/contact-and-business-validation/test-vectors-by-country.md`.
Ce fichier ne donne que la déclinaison Node.js / TypeScript, il ne redéfinit
pas les règles.

## Bibliothèques gratuites retenues

- **Téléphone** : libphonenumber-js (métadonnées libphonenumber). Analyse avec pays par défaut
  explicite, validité pour la région, type de ligne, stockage
  E.164. Aucune regex maison par pays.
- **Adresse** : les données libaddressinput via un portage maintenu pour JavaScript. Champs requis, ordre, libellés et format
  du code postal par pays ; cohérence code postal/localité par
  les bases officielles gratuites du pays de vente quand elles
  existent, source et date tracées.
- **TVA / entreprise** : les contrôles de formats et clés par pays issus de python-stdnum via un portage maintenu ; à défaut, tables régénérées depuis la source, jamais recopiées à la main. Existence TVA UE par le service
  officiel gratuit **VIES**, appelé côté serveur avec délai,
  réessai et statut « à revérifier » ; VIES simulé en test.

Versions épinglées dans le manifeste de dépendances du projet,
mises à jour suivies (les plans de numérotation et les formats
évoluent) ; aucune donnée d'accès, aucun service payant.

## Vérification

Jeux de tests par pays verts dans la suite de tests du projet,
validation côté serveur démontrée (requête directe sans passer
par le formulaire), suggestion d'adresse sans blocage définitif,
pas d'autoliquidation sur un numéro non vérifié.
