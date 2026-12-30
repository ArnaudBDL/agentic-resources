# Évaluations : évaluer un skill

> Statut : draft / experimental, non éprouvé. À valider sur un premier usage réel.

Comment évaluer un skill de la bibliothèque avant de le promouvoir hors draft :
scénarios représentatifs, critères écrits à l'avance, preuves conservées et verdict
humain. Un skill non évalué reste draft, quelle que soit sa qualité apparente.

## Principes
- Évaluer sur des cas représentatifs de l'usage réel, pas sur le cas qui arrange.
- Critères d'acceptation écrits avant l'essai, pas ajustés après coup.
- Conserver les preuves : sorties, diffs, résultats de tests, dates.
- Le verdict de promotion est humain ; l'évaluation prépare la décision.

## Préparation
- Choisir 3 à 5 scénarios : cas nominal, cas limite, cas d'erreur, cas hors périmètre.
- Pour chaque scénario : entrées fournies, résultat attendu, ce qui serait un échec.
- Préparer un projet d'essai jetable ou une branche dédiée ; jamais évaluer en production.
- Noter la version du skill et des outils utilisés (placeholders remplacés par les versions réelles de l'essai).

## Déroulement
- 1. Exécuter chaque scénario en suivant le skill à la lettre, sans aide extérieure non prévue.
- 2. Noter les endroits où le skill est ambigu, incomplet ou faux.
- 3. Vérifier les sorties avec les critères écrits ; lancer les tests du projet d'essai.
- 4. Remplir la fiche d'évaluation (gabarit fourni) avec preuves et écarts.
- 5. Proposer les corrections du skill ; réévaluer les scénarios touchés après correction.

## Verdict
- Draft maintenu : écarts bloquants ou scénarios insuffisants.
- Prêt à promouvoir : scénarios réussis, écarts mineurs corrigés ou assumés par écrit.
- À retirer ou refondre : le skill induit en erreur ou double un autre sans valeur.
- La promotion change le statut dans le registry, sur décision humaine uniquement.

## Limites
- Une évaluation ne prouve pas l'absence de défauts ; elle borne le risque connu.
- Draft : la méthode elle-même doit être éprouvée sur quelques skills.

## Exemple générique
- Skill évalué sur quatre scénarios dont un hors périmètre, critères écrits avant l'essai.
- Un écart bloquant trouvé sur le cas d'erreur ; skill corrigé puis scénario réévalué.
- Fiche datée conservée avec les preuves ; verdict humain : draft maintenu jusqu'au prochain essai.
- La promotion n'intervient qu'après un essai complet sans écart bloquant.

## Erreurs fréquentes
- Appliquer ce cadre mécaniquement sans l'adapter au risque et à la taille du projet.
- Sauter la vérification parce que le premier essai semblait bon.
- Laisser les écarts non tracés : ils se répètent au projet suivant.
- Promouvoir hors draft sans essai réel ni décision humaine.

## Promotion hors draft
- Éprouver sur un premier usage réel et consigner les écarts.
- Corriger ce document avant de le généraliser.
- Promotion sur décision humaine, statut mis à jour dans le registry.

## Mise en place dans un projet créé
- Copier les gabarits fournis dans le projet (`.ai/` pour le travail d'agent, `docs/` pour la documentation légère).
- Adapter les placeholders au projet pendant l'interview de cadrage ; ne rien laisser en `<...>` sans le signaler.
- Brancher le suivi dans GitHub : une tâche par lot, critères d'acceptation écrits.
- Respecter la racine imposée (.git/.ai/apps/docker/docs) et l'architecture du starter retenu.
- Versions des outils en placeholder `<version>` jusqu'à l'interview, puis épinglées dans les manifestes.
- Feu vert humain avant tout push, déploiement ou publication qui découle de ce cadre.

## Vérification
- Relire le résultat produit avec les critères écrits avant de commencer.
- Lancer les tests et le build du projet créé ; consigner ce qui n'a pas pu être vérifié.
- Vérifier qu'aucun secret ni donnée réelle n'a été introduit dans le dépôt.
- Mettre à jour `docs/commands.md` si une commande du quotidien a changé.
- Noter les écarts par rapport à ce cadre et leur motif, dans `.ai/` ou en MADR si l'architecture est touchée.
- Faire relire par l'humain tout point qui engage la sécurité, les données ou la publication.
