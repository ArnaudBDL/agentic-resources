# Migrations

Migrations SQL **hors de `src/`** et hors `.database/`
(`.database/` racine = données de la base, volume ignoré par
Git) : ce répertoire, à la racine du projet. Données initiales éventuelles dans `database/seeds/`.

Nommage générique **provisoire**, en attendant la syntaxe maison du
mainteneur (à ne pas inventer) : un fichier par migration, préfixe
d'ordre croissant et nom explicite, par exemple
`0001_create_users.sql`.
