---
name: contextual-memory
status: draft
maturity: experimental
---

# Mémoire contextuelle du projet

> Statut : draft / experimental — convention non testée en conditions réelles.
> Famille : `memory`. Ressource : `contextual-memory-convention`.

## Objet

Définir ce qu'un agent écrit, relit et purge dans le dossier
`.ai/` d'un projet créé — le dossier de travail de l'agent, à la
racine imposée (`.git`, `.ai`, `apps`, `docker`, `docs`).
Objectif : qu'une session suivante reprenne le fil sans relire
tout le dépôt, et sans que la mémoire devienne un dépotoir ni
un risque.

## `.ai/` n'est pas `docs/`

- `docs/` : documentation durable, pour les humains, relue et
  versionnée comme le code (ADR MADR, aide-mémoire des commandes,
  specs).
- `.ai/` : mémoire de travail des agents, factuelle et datée,
  utile à la reprise, sans valeur contractuelle.
- Une information qui engage le projet (décision, convention,
  contrat) monte dans `docs/` ; `.ai/` n'en garde qu'un pointeur.

## Structure suggérée

```text
.ai/
  context.md        # état courant du projet, en une page
  decisions.md      # pointeurs vers les ADR, pas de copie
  journal.md        # journal daté des sessions et actions
  open-questions.md # questions en attente d'arbitrage humain
  checkpoints/      # instantanés de reprise, datés
```

Les formats natifs de l'outil utilisé (instructions, agents
projetés dans `.github/`) restent à leurs emplacements natifs ;
`.ai/` ne les duplique pas.

## Quoi écrire

- **Contexte courant** : objectif en cours, branche feature,
  issue GitHub traitée, état d'avancement honnête.
- **Faits vérifiés** : commandes qui marchent, versions choisies
  à l'interview (`<version>`), pièges rencontrés et leur cause.
- **Décisions de session** : choix réversibles pris en autonomie,
  avec la raison en une ligne ; les choix engageants renvoient
  à un ADR.
- **Questions ouvertes** : ce qui attend un feu vert ou un
  arbitrage, formulé pour être tranché en une réponse.
- **Actions sous feu vert** : action, périmètre, accord obtenu,
  conformément à la policy des permissions des agents.
- **Échecs** : ce qui a été essayé et n'a pas marché, pour ne
  pas le retenter à l'identique.

Chaque entrée est datée, courte, et distingue fait, hypothèse et
décision. On écrit pour un repreneur qui n'a pas assisté à la
session.

## Quoi ne jamais écrire

- **Aucun secret** : clé, jeton, mot de passe, URL avec
  identifiants, valeur de `.env`. On note l'existence et
  l'emplacement attendu, jamais la valeur.
- Aucune donnée personnelle réelle, aucun nom de projet ou de
  personne tiers : exemples génériques uniquement.
- Aucune copie de documentation durable : un pointeur suffit.
- Aucune affirmation non vérifiée présentée comme un fait :
  l'hypothèse est étiquetée comme telle.

## Quoi relire, et quand

- **En début de session** : `context.md`, puis
  `open-questions.md`, puis les dernières entrées du journal.
  C'est le minimum avant de toucher au code.
- **Avant une action engageante** : les décisions et ADR liés,
  les permissions applicables.
- **À la reprise après interruption** : le dernier checkpoint,
  confronté à l'état réel du dépôt (branche, diff, CI) : en cas
  d'écart, le dépôt a raison, la mémoire est corrigée.
- Relire ne dispense pas de vérifier : la mémoire oriente, les
  sources (code, issues, ADR) tranchent.

## Mise à jour

- `context.md` est réécrit, pas empilé : il décrit l'état
  courant, l'historique vit dans le journal.
- Le journal est append-only et daté ; on ne réécrit pas le passé,
  on ajoute une correction.
- Une question tranchée quitte `open-questions.md` et sa réponse
  est consignée au journal ou en ADR selon son poids.

## Purge

- Checkpoints : conserver les derniers utiles, purger ceux que
  l'état du projet a rendus obsolètes ; la purge est annoncée
  dans le compte rendu, jamais silencieuse sur du contenu non lu.
- Journal : archiver par jalon dans `.ai/checkpoints/` plutôt
  que laisser croître indéfiniment.
- Toute entrée devenue fausse est corrigée ou retirée dès sa
  découverte ; une mémoire fausse est pire qu'une mémoire vide.
- Si un secret a été écrit par erreur : le retirer, le signaler,
  recommander sa rotation, et vérifier l'historique Git.

## Versionnement

- `.ai/` est versionné avec le projet sauf décision contraire du
  cadrage, car la reprise peut se faire sur une autre machine.
- Le `.gitignore` de référence exclut les fichiers temporaires
  de session ; ce qui est versionné doit être relisible par un
  humain sans gêne.

## Limites

- La mémoire contextuelle ne remplace ni le suivi GitHub, ni les
  ADR, ni la documentation.
- Elle ne crée aucun droit : ce qui exige un feu vert continue
  de l'exiger, même si une session précédente l'avait obtenu
  pour une autre action.
