# Gabarit pre-commit

À installer à la racine du projet en `.pre-commit-config.yaml`,
versions (`rev`) épinglées et validées par le projet, puis
`pre-commit install`. Échelle de contrôle : éditeur → pre-commit
épinglé → CI en mode vérification. Le scan de secrets fait partie
des hooks dès qu'il y a du code ; l'ajout Git reste sélectif.
