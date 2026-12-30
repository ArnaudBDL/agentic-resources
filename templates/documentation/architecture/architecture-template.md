# Gabarit — Architecture (arc42 allégé + C4)

> Statut : draft / expérimental.

## Objectif

Donner au projet une table des matières d'architecture reconnue et un
vocabulaire visuel partagé, sans produire un dossier exhaustif :
**arc42 allégé** (sections 1, 3, 4, 5, 8, 9, 11, 12) et diagrammes
**C4** niveaux contexte et conteneur en Mermaid. Le document vit dans
`docs/architecture/` (un fichier `architecture.md` ou un fichier par
section si le projet grandit) et se met à jour au fil des tranches.

Il remplace l'ancien gabarit d'architecture client : les surfaces
clientes y ont leur place (section 5, blocs de construction), mais
l'architecture couvre le système entier, pas seulement le client.
Les décisions elles-mêmes vivent en ADR (`docs/adr/`, format MADR) ;
ce document les référence, il ne les recopie pas. Les conceptions
discutées vivent en RFC ; ce document garde l'état courant.

## Quand l'utiliser

Dès qu'il y a plus d'un composant, une frontière externe, ou un choix
structurant à rendre lisible. Pour un script ou un site statique
simple, les sections 1, 3 et 5 en quelques paragraphes suffisent :
proportionner, et dire « sans objet » plutôt que remplir.

## Format canonique

````markdown
# Architecture — [Nom du projet]

- Statut : brouillon | en revue | acceptée
- Version : [x.y] — Date : [AAAA-MM-JJ]
- Liens : PRD (`docs/product/prd.md`), domaine (`docs/domain/`),
  ADR (`docs/adr/`), contrats (chemins dans les apps)

## 1. Introduction et objectifs

[Le système en quelques phrases : pour qui, quoi. Objectifs de
qualité prioritaires, chiffrés quand c'est possible — par exemple
disponibilité, délai de réponse, accessibilité, coût d'exploitation
— et dans quel ordre ils arbitrent quand ils se contredisent.
Parties prenantes et leurs attentes principales.]

## 3. Contexte et périmètre

### Contexte métier
[Qui utilise le système, quels systèmes externes il touche, quelles
données entrent et sortent. Ce qui est hors du système.]

```mermaid
C4Context
    title Contexte — [Nom du projet]
    Person(utilisateur, "Utilisateur", "Rôle et besoin principal")
    System(systeme, "[Nom du système]", "Ce qu'il fait, en une phrase")
    System_Ext(externe, "[Système externe]", "Rôle")
    Rel(utilisateur, systeme, "Utilise", "HTTPS")
    Rel(systeme, externe, "Échange", "API / événements")
```

### Contexte technique
[Canaux, protocoles, formats aux frontières. Contrats
machine-lisibles de référence : OpenAPI / AsyncAPI / JSON Schema,
avec leurs chemins dans le dépôt.]

## 4. Stratégie de solution

[Les grandes décisions qui structurent tout le reste, en quelques
points, chacune référencée à son ADR : découpage, stacks et versions
choisies pendant l'interview, hébergement, stratégie de données,
sécurité. C'est le résumé exécutable des ADR, pas leur copie.]

## 5. Vue des blocs de construction

[Les conteneurs du système et leurs responsabilités. Une ligne par
conteneur : rôle, technologie, données détenues, contrats exposés.
Les surfaces clientes (web, mobile, desktop) sont des conteneurs
comme les autres : couches, gestion d'état, mode dégradé et
conventions inter-surfaces se décrivent ici, sans recopier les
contrats.]

```mermaid
C4Container
    title Conteneurs — [Nom du projet]
    Person(utilisateur, "Utilisateur")
    System_Boundary(systeme, "[Nom du système]") {
        Container(web, "Application web", "[stack]", "Interface utilisateur")
        Container(api, "API", "[stack]", "Règles métier et contrats")
        ContainerDb(bdd, "Base de données", "[moteur]", "Données cœur")
        Container(worker, "Tâches de fond", "[stack]", "Envois et traitements différés")
    }
    Rel(utilisateur, web, "Utilise", "HTTPS")
    Rel(web, api, "Appelle", "JSON/HTTPS — contrat OpenAPI")
    Rel(api, bdd, "Lit/écrit")
    Rel(api, worker, "Publie", "Événements — contrat AsyncAPI")
```

[Descendre au niveau composant (C4 niveau 3) seulement là où la
complexité le justifie, pour un conteneur à la fois.]

## 8. Concepts transverses

[Ce qui s'applique partout, décrit une fois :]

- **Sécurité** : authentification, autorisation, secrets (où ils
  vivent, jamais leurs valeurs), traces d'audit, niveau d'exigence
  visé selon le projet.
- **Données personnelles** : nature, base de collecte, conservation,
  droits des personnes, sous-traitants qui les voient.
- **Erreurs et résilience** : que fait le système quand une
  dépendance tombe, modes dégradés acceptables, reprises.
- **Observabilité** : journaux, métriques, alertes — qui est
  prévenu, à quelles heures.
- **Déploiement et exploitation** : environnements, `docker/`,
  déploiement progressif, retour arrière, sauvegardes et
  restaurations testées.
- **Expérience** : principes UX, accessibilité, langues, ton des
  erreurs.
- **Conventions de code** : renvoi aux conventions de stack du
  projet, pas de recopie.

## 9. Décisions d'architecture

[Index des ADR : numéro, titre, statut, date. Le contenu vit dans
`docs/adr/NNNN-titre.md` (MADR), immuable, remplacé par supersession
jamais réécrit.]

| ADR | Titre | Statut | Date |
|---|---|---|---|
| 0001 | […] | acceptée | […] |

## 11. Risques et dettes techniques

[Risques techniques et dettes assumées, avec parade ou échéance de
réexamen. Reprend les risques techniques du registre unique du PRD
sans créer un second registre : ici le détail technique, là-bas la
vue d'ensemble.]

| # | Risque / dette | Impact | Parade ou échéance |
|---|---|---|---|
| R-… | […] | […] | […] |

## 12. Glossaire

[Renvoi à `docs/domain/` qui fait foi pour le vocabulaire métier.
Ne lister ici que les termes techniques propres à l'architecture.]
````

Sections arc42 écartées dans la version allégée — 2 (contraintes,
reprises au PRD §7), 6 (vue d'exécution : scénarios dans les specs de
feature), 7 (vue de déploiement : section 8 ci-dessus, à détailler
si le déploiement devient complexe), 10 (exigences de qualité :
section 1 et non-fonctionnel des specs). Si un projet a besoin d'une
section écartée, l'ajouter est une adaptation tracée, pas une faute.

## Exemple générique (extraits)

Projet fictif : outil de réservation de salles.

- **§1 Objectifs de qualité** : 1) aucune double réservation (règle
  d'or, prime sur la disponibilité) ; 2) réponse < 1 s sur le
  parcours de réservation ; 3) exploitable par une seule personne.
- **§4 Stratégie** : monolithe modulaire plutôt que services séparés
  (ADR-0002) ; contrainte d'unicité portée par la base de données,
  pas seulement par le code (ADR-0003).
- **§8 Résilience** : si l'envoi d'e-mails tombe, la réservation
  reste valide et l'envoi est rejoué ; l'utilisateur voit « envoi en
  attente », pas une erreur bloquante.
- **§11 Dette** : pas de file de messages dédiée au départ ; réexamen
  si le volume d'envois dépasse le seuil noté dans l'ADR-0004.

## Critères de qualité

- Les diagrammes C4 contexte et conteneur existent, sont en Mermaid
  (donc versionnés et relisables en diff), et correspondent au réel :
  un conteneur absent du diagramme ou un diagramme sans conteneur
  réel est un finding de revue.
- Chaque grande décision de la section 4 référence un ADR ; aucun ADR
  accepté n'est contredit par le document.
- Les contrats sont référencés par chemin en format machine-lisible,
  jamais recopiés en prose.
- Sécurité, données personnelles, résilience et exploitation sont
  traitées en section 8, pas promises pour plus tard.
- Le glossaire renvoie au domaine ; pas de second vocabulaire.

## Anti-patterns

- Architecture-catalogue de technologies sans objectifs de qualité ni
  arbitrages.
- Diagramme unique illisible mélangeant contexte, conteneurs et
  classes.
- Décisions recopiées depuis les ADR, qui divergent ensuite.
- Surfaces clientes décrites en détail d'écran ; ce sont des
  conteneurs avec responsabilités, pas des maquettes.
- Document figé à la conception initiale, jamais mis à jour après les
  tranches : l'architecture décrit l'état courant, git garde
  l'histoire.

## Definition of Ready

- [ ] Objectifs de qualité priorisés, chiffrés quand possible.
- [ ] C4 contexte et conteneur en Mermaid, fidèles au réel visé.
- [ ] Stratégie de solution référencée aux ADR, stacks et versions
      tracées.
- [ ] Concepts transverses traités : sécurité, données, résilience,
      observabilité, déploiement.
- [ ] Risques et dettes techniques listés avec parades ou échéances.
