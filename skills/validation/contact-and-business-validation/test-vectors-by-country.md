# Jeux de tests de validation par pays

Statut : draft / experimental. Vecteurs fictifs, réservés ou de
documentation : ne jamais appeler ces numéros, ne jamais poster à
ces adresses, ne jamais utiliser ces numéros fiscaux en
production. Règles : `conventions/validation/contact-and-business-validation.md`.
VIES est **toujours simulé** en test (réponses enregistrées),
jamais appelé en CI. Compléter par pays de vente réel au cadrage,
depuis la documentation des bibliothèques (libphonenumber,
libaddressinput, python-stdnum), pas de mémoire.

## Téléphone (libphonenumber)

| Pays | Entrée | Attendu |
|---|---|---|
| GB | 020 7946 0958 | valide, E.164 +442079460958 (plage réservée à la fiction) |
| US | +1 650-253-0000 | valide, E.164 +16502530000 (exemple de documentation) |
| FR | 06 12 34 56 7 | invalide : trop court pour le plan français |
| FR | +33 6 12 34 56 78 90 | invalide : trop long |
| DE | 030 901820 | format berlinois plausible, à confirmer par la bibliothèque |
| — | abcdef | invalide : pas un numéro |
| — | numéro valide d'un pays saisi avec un autre pays par défaut | analysé selon le pays par défaut explicite, jamais deviné |

Contrôles associés : normalisation E.164 stable (réanalyser le
résultat donne le même numéro), type de ligne mobile/fixe quand
la métadonnée le fournit, message d'erreur nommant le pays
attendu.

## Adresse postale (libaddressinput + bases officielles gratuites)

| Pays | Cas | Attendu |
|---|---|---|
| FR | code postal 75001, localité Paris | cohérent si la base gratuite couvre la France |
| FR | code postal 75001, localité Marseille | incohérence signalée, suggestion proposée, confirmation possible |
| FR | code postal 7500 | format invalide (5 chiffres attendus) |
| BE | code postal 1000, localité Bruxelles | format belge accepté (4 chiffres) |
| CH | code postal 8001, localité Zürich | format suisse accepté |
| CA | code postal H2X 1Y6 | format canadien accepté (lettre-chiffre) |
| CA | code postal 75001 | format canadien refusé |
| US | ZIP 94103, État CA | format accepté, État requis par le format du pays |
| GB | code postal SW1A 1AA | format britannique accepté |
| DE | code postal 10115, localité Berlin | format allemand accepté |

Contrôles associés : formulaire adapté au pays (champs requis et
libellés), suggestion sans blocage définitif, adresse d'origine
conservée à côté de l'adresse normalisée.

## TVA et numéro d'entreprise (python-stdnum, VIES simulé)

| Pays | Cas | Attendu |
|---|---|---|
| FR | numéro de TVA au format FR + 2 caractères de clé + 9 chiffres, clé fausse | format reconnu, clé invalide, refusé pour l'autoliquidation |
| BE | numéro d'entreprise de 10 chiffres commençant par 0 ou 1, clé fausse | clé invalide, refusé |
| DE | numéro de TVA au format DE + 9 chiffres, clé fausse | clé invalide, refusé |
| UE | numéro au format valide, VIES simulé « actif » | existence vérifiée, nom/adresse du registre tracés si renvoyés |
| UE | numéro au format valide, VIES simulé « inactif » | pas d'autoliquidation, message clair, procédure manuelle possible |
| UE | VIES simulé indisponible (délai dépassé) | statut « à revérifier », commande non bloquée, pas d'autoliquidation en silence |
| Hors UE | format couvert par la bibliothèque, clé valide | format vérifié seulement, dit comme tel |

Les numéros fiscaux de test à clé valide se prennent dans la
documentation et les tests de python-stdnum (exemples de la
bibliothèque), jamais inventés : une clé « qui a l'air juste »
fausse le jeu de tests.
