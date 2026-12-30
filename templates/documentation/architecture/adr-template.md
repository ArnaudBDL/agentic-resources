# Gabarit d'ADR — enregistrement de décision d'architecture

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans le dossier des décisions du projet,
> nommé `ADR-XXX-<slug>.md` avec un numéro jamais réutilisé, remplacer
> chaque passage entre chevrons et supprimer ce mode d'emploi.
>
> Articulation bibliothèque : **quand** et **comment** enregistrer une
> décision (modes de décision, états, qui approuve) relève de la
> convention `decision-recording-convention` ; le **contrat machine**
> commun des décisions (mode, statut, contexte, justification,
> conséquences, approbation) est le schéma `decision-schema`
> (`schemas/decisions/decision.schema.json`). Le présent gabarit est
> la forme documentaire d'une décision d'architecture : ses sections
> correspondent aux champs du schéma, sans le remplacer. Si le projet
> tient aussi un enregistrement machine de la décision, les deux
> formes disent la même chose ; en cas de divergence, corriger
> immédiatement plutôt que laisser deux vérités.

## Quand écrire un ADR

Un ADR se justifie quand la décision est structurante et coûteuse à
revenir : choix de technologie ou de framework, frontière de couche
ou de service, modèle de données, stratégie d'authentification,
hébergement, contrat public. Un choix courant et réversible se
documente dans le code ou la tâche, pas dans un ADR : un journal de
décisions noyé sous le trivial ne protège plus l'essentiel.

## États

`Proposé` → `Accepté` ou `Rejeté` ; un ADR accepté peut ensuite être
`Remplacé par ADR-YYY` ou `Obsolète`. Un ADR accepté ne se réécrit
pas pour changer la décision : on en écrit un nouveau qui le remplace,
et l'ancien pointe vers lui. Seules les corrections factuelles
(lien, coquille) touchent un ADR accepté, sans changer son sens.

## ADR à copier

```md
# ADR-XXX — <Titre de la décision>

## Statut

Proposé | Accepté | Rejeté | Remplacé par ADR-YYY | Obsolète

## Date

YYYY-MM-DD

## Contexte

<La situation qui exige une décision, factuellement : contraintes
connues, forces en présence, ce qui se passe si on ne décide pas.
Ne pas inventer les faits du projet ; une hypothèse est écrite comme
hypothèse. Ce contexte correspond au champ context du schéma des
décisions.>

## Décision

<La décision prise, énoncée sans ambiguïté : « Nous choisissons… »,
avec son périmètre exact. Tant qu'elle n'est pas confirmée, le statut
reste Proposé et cette section décrit la proposition. Mode de
décision et approbation selon la convention decision-recording.>

## Options envisagées

### Option A — <nom>

<Description courte.>

Avantages :

- <...>

Inconvénients :

- <...>

### Option B — <nom>

<Description courte.>

Avantages :

- <...>

Inconvénients :

- <...>

<Inclure l'option « ne rien changer » quand elle est réelle : c'est
souvent elle qu'on compare implicitement.>

## Conséquences

### Positives

- <Ce que la décision rend possible ou plus simple.>

### Négatives et risques assumés

- <Ce qu'elle coûte, contraint ou rend plus difficile. Une décision
  sans conséquence négative énoncée n'a pas été examinée.>

### Travaux de suivi

- <Tâches, migrations ou vérifications que la décision déclenche,
  référencées au kanban quand elles deviennent du travail.>

## Références

- <Spec, tâche, convention ou document de contexte concernés,
  par chemin relatif au projet.>
- <ADR lié ou remplacé, le cas échéant.>
```

## Règles de rédaction

- **Concis** : un ADR tient en une à deux pages. Ce n'est ni une
  spécification, ni un tutoriel sur la technologie choisie.
- **Factuel** : contexte vérifiable, options réellement envisagées,
  conséquences honnêtes. Ne pas réécrire l'histoire après coup pour
  faire paraître la décision évidente.
- **Daté et stable** : numéro et date ne changent pas ; le titre dit
  la décision, pas le problème (« Choisir PostgreSQL pour les données
  métier », pas « Base de données »).
- **Aucun secret** : ni identifiant, ni jeton, ni URL interne
  sensible ; référencer le document approprié sans en recopier le
  contenu sensible.
- **Exemple générique dans la bibliothèque** : un ADR de projet réel
  reste dans son projet ; seuls des exemples neutres entrent dans les
  ressources communes.

## Contrôle avant acceptation

- [ ] Statut, date et numéro corrects ; numéro jamais réutilisé.
- [ ] Contexte factuel, hypothèses marquées comme telles.
- [ ] Au moins deux options comparées, ou l'absence d'alternative
      réelle explicitement justifiée.
- [ ] Conséquences négatives énoncées, travaux de suivi référencés.
- [ ] Approbation obtenue selon le mode de décision applicable
      (convention decision-recording, policy human-in-the-loop).
- [ ] Enregistrement machine aligné sur `decision-schema` si le
      projet en tient un.
