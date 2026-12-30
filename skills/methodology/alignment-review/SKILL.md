---
name: alignment-review
description: relit un dossier de cadrage ou de specs pour vérifier la cohérence entre documents et depuis plusieurs points de vue. utiliser avant une baseline, un gate de readiness ou une reprise de projet.
---

# Alignment Review

## Objectif

Vérifier qu'un ensemble de documents raconte le même projet, et que ce
projet tient debout vu depuis plusieurs points de vue. Deux revues en
une, qui se renforcent :

1. **Revue d'alignement inter-documents** : contradictions, trous,
   doublons et dérives entre documents (vision, périmètre, capacités,
   architecture, specs, décisions).
2. **Revue multi-rôles condensée** : relecture depuis des postures
   sélectionnées (patron, utilisateur, développeur, sécurité, chef de
   produit, UX, et rôles optionnels selon le projet), chacune cherchant
   ce qui la ferait échouer.

La revue produit des findings classés et un verdict. Elle ne réécrit
pas les documents à la place de leurs auteurs, et elle n'arbitre pas :
les arbitrages appartiennent au porteur (`human-in-the-loop`).

## Entrées

- Le dossier à relire : cadrage, specs, ou les deux, dans leur version
  candidate à baseline.
- Le registre des décisions, le registre des hypothèses, le registre
  des questions ouvertes.
- Le contexte du projet et ses contraintes (convention
  `project-discovery` pour relire l'existant sans le supposer).
- Le motif de la revue : gate de readiness, baseline de specs,
  recadrage, reprise, doute ponctuel.

Si un document attendu est absent, c'est un finding, pas une raison
d'arrêter la revue — sauf si l'absence rend la revue elle-même
impossible, ce qui se dit explicitement.

## Sélection des rôles

Le noyau est toujours présent : patron, utilisateur, développeur,
responsable sécurité, chef de produit, UX designer. Le juriste
rejoint dès que données sensibles, engagements ou argent sont en jeu.
Les rôles optionnels s'activent sur les mêmes critères que dans le
skill `framing-interview` : comptable (facturation), client distinct
de l'utilisateur, marketing (acquisition), investisseur (financement
ou vérification de viabilité), opérations (service en ligne), support
(utilisateurs externes), données (volume, rapports, migration),
conformité (secteur régulé).

La sélection retenue est écrite en tête du rapport, avec le motif
d'activation ou de non-activation de chaque rôle optionnel. Une revue
qui n'a pas regardé depuis un angle pertinent doit le dire, pas le
laisser deviner.

## Méthode

### 1. Cartographier le dossier

Lister les documents présents, leur statut (brouillon, en revue,
baseline), leur date et leur rôle. Identifier les documents manquants
au regard de la convention `specifications` et du workflow
`project-framing`. Toute la suite se réfère à cette carte : un finding
cite toujours le ou les documents concernés.

### 2. Revue d'alignement inter-documents

Contrôles systématiques :

- **Traçabilité descendante** : chaque capacité cœur trace vers un
  acteur et un élément de valeur ; chaque spec trace vers une capacité ;
  chaque critère d'acceptation trace vers une spec.
- **Traçabilité ascendante** : aucun élément de spec, d'écran ou
  d'architecture ne sert un besoin absent du cadrage (fonctionnalité
  orpheline, souvent signe de dérive de périmètre).
- **Vocabulaire** : même concept, même nom partout ; les synonymes
  sauvages et les homonymes sont des findings, car ils deviendront des
  bugs ou des malentendus contractuels.
- **États et règles** : les états d'une entité et leurs transitions
  sont identiques dans les règles métier, les flux, les contrats
  d'interface et les critères d'acceptation.
- **Chiffres** : volumes, délais, seuils, prix et quotas concordent
  entre documents ; un chiffre sans source est signalé comme hypothèse.
- **Décisions** : aucune décision du registre n'est contredite par un
  document plus récent sans décision de révision ; aucune décision
  structurante n'est appliquée sans être enregistrée
  (`decision-recording`).
- **Hypothèses et questions ouvertes** : les hypothèses critiques ont
  un statut à jour ; les questions ouvertes bloquantes ont un
  responsable et une échéance ; rien n'a disparu silencieusement.
- **Hors périmètre** : ce qui est déclaré hors périmètre n'apparaît
  pas, même en filigrane, dans les specs ou les parcours.

### 3. Revue multi-rôles condensée

Chaque rôle relit le dossier avec sa question directrice :

| Rôle | Question directrice |
|---|---|
| Patron | Ce dossier décrit-il le projet que je veux porter, avec ses contraintes non négociables respectées ? |
| Utilisateur | Puis-je accomplir mon parcours principal, y compris quand je me trompe ? |
| Développeur | Puis-je construire ceci sans deviner les règles, les états et les cas limites ? |
| Sécurité | Où sont les abus, les fuites et les traces manquantes ? |
| Chef de produit | Le périmètre est-il cohérent, priorisé, et le hors périmètre tenu ? |
| UX designer | Les parcours, états vides et erreurs sont-ils pensés, accessibles, dans les bonnes langues ? |
| Juriste | Quelles obligations et quels engagements ce dossier crée-t-il, et sont-ils tenables ? |
| Comptable | L'argent est-il traçable : prix, taxes, pièces, remboursements ? |
| Client | Pourquoi paierais-je, et qu'est-ce qui me ferait partir ? |
| Marketing | La promesse publique est-elle tenue par le produit décrit ? |
| Investisseur | Les hypothèses qui tuent le projet sont-elles nommées et testées ? |
| Opérations | Puis-je déployer, superviser, sauvegarder, restaurer, revenir en arrière ? |
| Support | Puis-je diagnostiquer et aider sans demander de secrets ? |
| Données | Sources de vérité, historisation, qualité et exports sont-ils définis ? |
| Conformité | Les obligations sont-elles listées avec responsables et preuves ? |

Un rôle ne produit de findings que dans son angle. Les doublons entre
rôles sont fusionnés en citant les rôles concernés : un même problème
vu par trois rôles est plus grave, pas trois fois le même finding.

### 4. Classer, puis conclure

Chaque finding reçoit une sévérité (ci-dessous), puis le verdict est
rendu. La revue se termine par les actions de correction proposées,
avec pour chacune le document à corriger et le responsable suggéré.

## Sévérités

- **Critique** : bloque l'exécution ou crée un risque majeur.
  Exemples : contradiction sur une règle métier cœur, donnée sensible
  sans traitement cadré, capacité cœur sans acteur, décision
  structurante contredite, obligation légale ignorée. Un finding
  critique ouvert interdit le verdict go.
- **Majeur** : causera un retravail significatif ou un échec probable
  si on avance ainsi. Exemples : état d'entité incohérent entre specs,
  hypothèse critique sans plan de validation, exploitation sans
  responsable, chiffre clé sans source. Compatible avec un go avec
  réserves seulement si le porteur assume le risque par écrit.
- **Moyen** : gêne réelle mais corrigeable en cours de route sans
  retravail majeur. Exemples : vocabulaire incohérent sur un concept
  secondaire, parcours d'erreur incomplet, question ouverte non
  bloquante sans échéance.
- **Mineur** : forme, clarté, confort de lecture. Exemples : section
  mal placée, exemple daté, lien mort. À corriger quand on touche le
  document, sans en faire un chantier.

La sévérité juge l'impact si on ne corrige pas, pas l'effort de
correction. Un finding facile à corriger peut être critique.

## Format de finding

```markdown
### [ALN-001] [Titre court du problème]

- Sévérité : critique | majeur | moyen | mineur
- Rôles concernés : [rôle(s) qui l'ont relevé]
- Documents : [document + section, pour chaque source]
- Constat : [ce qui est écrit, cité ou résumé fidèlement]
- Problème : [pourquoi c'est un problème, conséquence si non corrigé]
- Correction proposée : [action concrète, document à modifier]
- Arbitrage requis : oui | non — [si oui, les options]
```

Règles : un finding = un problème ; pas de finding sans document cité ;
pas de critique sans conséquence énoncée ; les constats citent le
dossier, ils ne le paraphrasent pas de mémoire.

## Verdict

- **Go** : aucun finding critique ni majeur ouvert ; les moyens et
  mineurs sont listés avec un plan de correction qui ne bloque pas.
- **Go avec réserves** : aucun critique ouvert ; des majeurs subsistent
  mais le porteur les assume par écrit comme risques, avec échéance de
  réexamen. Les réserves sont énumérées dans le verdict, pas noyées
  dans le rapport.
- **No-go** : au moins un critique ouvert, ou un ensemble de majeurs
  qui rend l'exécution hasardeuse. Le verdict nomme les findings
  bloquants et ce qui les fermerait.

Le verdict est une recommandation argumentée ; la décision d'avancer
malgré un no-go appartient au porteur, tracée comme décision avec les
risques assumés.

## Rapport de revue

Structure du livrable :

1. Contexte : motif, périmètre relu, versions des documents, rôles
   activés et motifs.
2. Verdict et réserves éventuelles, en tête.
3. Findings classés par sévérité décroissante, au format ci-dessus.
4. Points forts constatés : ce qui est cohérent et ne doit pas être
   cassé par les corrections. Une revue qui ne signale que des
   problèmes pousse à tout réécrire, y compris ce qui va bien.
5. Questions ouvertes nouvelles soulevées par la revue, à verser au
   registre.
6. Actions proposées : correction, document, responsable suggéré,
   échéance suggérée.

Le gabarit `alignment-review` (templates de spécifications) fournit le
format de document correspondant pour le dossier du projet.

## Contraintes

- Ne pas inventer de contenu absent du dossier pour le critiquer ou le
  défendre : l'absence se constate, elle ne se remplit pas.
- Ne pas réécrire les documents relus pendant la revue ; proposer les
  corrections, laisser leurs auteurs ou le porteur les appliquer.
- Ne pas rendre d'avis juridique, comptable ou fiscal : le rôle
  juriste ou comptable signale les sujets à valider, rien de plus.
- Ne pas gonfler les sévérités pour se faire entendre, ni les dégonfler
  pour faire plaisir : la grille ci-dessus fait foi.
- Signaler les limites de la revue : documents non fournis, angles
  non couverts, compétences absentes.

## Résultat attendu

- Un rapport de revue avec verdict motivé.
- Des findings cités, classés, corrigeables, avec arbitrages formulés.
- Les réserves et risques assumés explicites si le verdict est
  conditionnel.
- Le dossier prêt pour baseline, ou la liste exacte de ce qui l'en
  sépare.
