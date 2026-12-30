# Gabarit d'ADR — format MADR

> **Mode d'emploi du gabarit** (à supprimer dans le fichier produit) :
> copier le bloc ci-dessous dans `docs/adr/NNNN-<titre-en-kebab-case>.md`
> du projet, numéro sur quatre chiffres, jamais réutilisé, remplacer
> chaque passage entre chevrons et supprimer ce mode d'emploi.
> Ajouter une ligne à l'index `docs/adr/README.md`.
>
> Format : **MADR** (Markdown Architectural Decision Records), le
> standard adopté pour les décisions d'architecture. Convention :
> `conventions/general/documentation.md`.

## Quand écrire un ADR

Un ADR se justifie quand la décision est structurante et coûteuse à
défaire : choix de technologie ou de framework, frontière de couche
ou de service, modèle de données, stratégie d'authentification,
hébergement, contrat public. Un choix courant et réversible se
documente dans le code, l'issue GitHub ou le message de commit, pas
dans un ADR : un journal noyé sous le trivial ne protège plus
l'essentiel.

## Emplacement, nommage, index

- `docs/adr/NNNN-titre-en-kebab-case.md` : numéro séquentiel sur
  quatre chiffres (`0001-…`, `0002-…`), titre qui dit la décision,
  pas le problème (« choisir-postgresql-pour-les-donnees-metier », pas
  « base-de-donnees »).
- Le numéro n'est **jamais réutilisé**, même si l'ADR est rejeté ou
  remplacé : les références externes pointent dessus.
- `docs/adr/README.md` est l'index : une ligne par ADR (numéro,
  titre, statut), généré ou tenu à la main dans le même changement
  que l'ajout de l'ADR.
- L'ADR fichier est la source unique de la décision. Si le projet
  tient aussi un enregistrement machine, les deux disent la même
  chose ; en cas de divergence, corriger immédiatement plutôt que
  laisser deux vérités.

## Statuts, immuabilité, supersession

Statuts MADR : `proposed` → `accepted` ou `rejected` ; un ADR accepté
peut ensuite être `deprecated` ou `superseded by ADR-NNNN`.

- Un ADR **accepté est immuable** : on ne le réécrit pas pour changer
  la décision. Pour revenir dessus, on écrit un **nouvel ADR** qui le
  remplace ; le nouveau cite l'ancien dans son contexte, l'ancien
  passe en `superseded by ADR-NNNN` avec un lien — c'est la seule
  modification admise sur un ADR accepté, avec les corrections
  factuelles qui ne changent pas le sens (lien, coquille).
- Ne pas réécrire l'histoire après coup pour faire paraître la
  décision évidente : le contexte reste celui du moment de décider.
- Un ADR `proposed` se discute en demande de fusion comme du code ;
  les commentaires de revue suivent Conventional Comments.

## ADR à copier

```md
---
status: proposed
date: YYYY-MM-DD
decision-makers: [<qui décide>]
consulted: [<qui a été consulté, optionnel>]
informed: [<qui est informé, optionnel>]
---

# <Titre de la décision, à l'infinitif ou en choix énoncé>

## Contexte et énoncé du problème

<La situation qui exige une décision, factuellement : contraintes
connues, forces en présence, ce qui se passe si on ne décide pas.
Ne pas inventer les faits du projet ; une hypothèse est écrite comme
hypothèse. Deux ou trois paragraphes suffisent.>

## Facteurs de décision (decision drivers)

- <Critère 1 qui fera pencher le choix, ex. : coût d'exploitation>
- <Critère 2, ex. : compétences disponibles dans l'équipe>
- <Critère 3, ex. : réversibilité, délai, conformité>

## Options envisagées

- <Option A>
- <Option B>
- <Ne rien changer, si c'est une option réelle>

## Résultat de la décision

Option choisie : « <Option X> », parce que <justification courte,
rattachée aux facteurs de décision ci-dessus>.

### Conséquences

- Positif, parce que <ce que la décision rend possible ou plus simple>.
- Positif, parce que <...>.
- Négatif, parce que <ce qu'elle coûte, contraint ou rend plus
  difficile>. <Une décision sans conséquence négative énoncée n'a
  pas été examinée.>
- Négatif, parce que <risque assumé et comment il est contenu>.

### Confirmation

<Comment on vérifiera que la décision est bien mise en œuvre et
tient dans le temps : revue d'architecture, test d'architecture,
contrôle en intégration continue, métrique, date de réexamen. Si
aucune confirmation n'est prévue, le dire plutôt que l'inventer.>

## Avantages et inconvénients des options

### <Option A>

<Description courte.>

- Positif, parce que <...>.
- Négatif, parce que <...>, parce que <...>.
- Neutre, parce que <...>.

### <Option B>

<Description courte.>

- Positif, parce que <...>.
- Négatif, parce que <...>.

## Plus d'informations

- <Spec, issue GitHub, convention ou document concernés, par lien
  relatif ou référence d'issue.>
- <ADR lié ou remplacé, le cas échéant : « Remplace ADR-NNNN ».>
- <Travaux de suivi déclenchés par la décision, tracés en issues
  GitHub plutôt qu'en liste morte ici.>
```

## Règles de rédaction

- **Concis** : un ADR tient en une à deux pages. Ce n'est ni une
  spécification, ni un tutoriel sur la technologie choisie.
- **Factuel** : contexte vérifiable, options réellement envisagées,
  conséquences honnêtes, facteurs de décision explicites.
- **Daté et stable** : numéro, date et titre ne changent pas après
  acceptation.
- **Aucun secret** : ni identifiant, ni jeton, ni URL interne
  sensible ; référencer le document approprié sans en recopier le
  contenu sensible.
- **Exemple générique dans la bibliothèque** : un ADR de projet réel
  reste dans son projet ; seuls des exemples neutres entrent dans les
  ressources communes.

## Contrôle avant acceptation

- [ ] Statut, date, décideurs et numéro corrects ; numéro jamais
      réutilisé ; index `docs/adr/README.md` à jour.
- [ ] Contexte factuel, hypothèses marquées comme telles, facteurs
      de décision énoncés.
- [ ] Au moins deux options comparées, ou l'absence d'alternative
      réelle explicitement justifiée.
- [ ] Conséquences négatives énoncées ; confirmation prévue ou
      absence assumée ; travaux de suivi tracés en issues.
- [ ] Approbation obtenue selon le mode de décision du projet
      (policy human-in-the-loop) ; si l'ADR en remplace un autre,
      l'ancien est passé en `superseded by` avec lien.
