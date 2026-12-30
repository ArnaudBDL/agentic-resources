---
name: framing-interview
description: conduit l'interview de cadrage d'un projet, y compris en multi-points de vue. utiliser pour comprendre le besoin, faire émerger les contradictions et suivre les questions ouvertes sans rien inventer.
---

# Framing Interview

## Objectif

Faire émerger, par l'entretien, ce qu'un projet doit être avant qu'on
le spécifie ou qu'on le construise : problème, utilisateurs, valeur,
périmètre, contraintes, risques. L'interview alimente le workflow
`project-framing` ; elle ne décide pas à la place du porteur.

Le principe directeur est l'interview multi-points de vue : l'agent
adopte tour à tour la posture de plusieurs rôles (patron, utilisateur,
développeur, sécurité…) et pose, depuis chaque posture, les questions
que ce rôle poserait réellement. Un même projet raconté six fois sous
six angles révèle les angles morts qu'un récit unique masque.

## Entrées

- La demande ou l'idée initiale, même informelle.
- La fiche de qualification si elle existe (nature du projet, enjeu,
  contraintes dures) ; sinon, la première passe d'interview la produit.
- Les documents existants pertinents, relus avant de questionner :
  on ne demande jamais ce qu'une source accessible dit déjà
  (convention `project-discovery`).
- Les décisions déjà acceptées, qui bornent l'interview.

## Règles de conduite

### Non-invention

- Ne jamais compléter une réponse manquante par une supposition
  présentée comme un fait.
- Toute supposition utile est formulée comme hypothèse, soumise au
  porteur, et inscrite au registre des hypothèses si elle est retenue.
- Distinguer dans le compte rendu : fait énoncé, opinion, hypothèse,
  décision. Ne pas transformer une proposition de l'agent en exigence.
- Si le porteur ne sait pas, la bonne réponse est « question ouverte »,
  pas une valeur par défaut silencieuse.

### Suivi des questions ouvertes

- Chaque question sans réponse entre au registre : question, rôle qui
  l'a soulevée, phase concernée, caractère bloquant ou non,
  responsable de la réponse, échéance.
- À chaque reprise d'interview, commencer par les questions ouvertes
  bloquantes et celles dont l'échéance est passée.
- Une question ouverte fermée par une hypothèse assumée le dit
  explicitement ; elle ne disparaît pas du registre, elle change de
  statut.

### Challenge des réponses floues

Une réponse floue n'est pas une réponse fausse : c'est une réponse
incomplète qu'il faut aider à préciser, sans agressivité et sans
lâcher. Techniques :

- **Quantifier** : « beaucoup d'utilisateurs » → combien, à quel
  horizon, mesuré comment ? « rapide » → quel délai acceptable, pour
  quelle opération ?
- **Exemplifier** : « ça doit être simple » → raconte-moi le dernier
  cas concret, de bout en bout, avec les noms des étapes.
- **Borner** : « on verra plus tard » → qu'est-ce qui doit exister au
  premier jour pour que ce soit utile, et qu'est-ce qui peut
  attendre sans dommage ?
- **Contre-exemple** : « tout le monde pourra réserver » → qui ne
  doit surtout pas pouvoir le faire ? Que se passe-t-il si deux
  personnes demandent la même ressource au même moment ?
- **Conséquence** : « on garde tout, indéfiniment » → qui paie le
  stockage, qui répond si ces données fuient, qui les supprime ?
- **Alternative** : « il faut une application mobile » → quel besoin
  le mobile sert-il que le web ne sert pas ? Que perd-on à commencer
  sans lui ?
- **Preuve** : « les utilisateurs veulent ça » → qui l'a dit, quand,
  dans quel contexte ? Qu'est-ce qui te ferait changer d'avis ?

Si le flou persiste après deux relances, l'inscrire en question
ouverte plutôt que forcer une réponse de façade.

### Rythme

- Une question à la fois dans l'échange oral ; regrouper les questions
  liées dans l'échange écrit.
- Reformuler brièvement ce qui est compris avant de passer au rôle
  suivant, pour laisser corriger.
- Annoncer le changement de point de vue : « Je me mets maintenant à
  la place de l'utilisateur qui découvre l'outil. »
- S'arrêter quand les réponses se répètent : la saturation est un
  signal de fin de passe, pas un échec.

## Déroulement en trois passes

1. **Passe de qualification** : nature du projet, porteur, contraintes
   dures, horizon, profondeur de cadrage. Produit la liste des rôles
   à activer.
2. **Passe multi-points de vue** : chaque rôle activé pose ses
   questions (listes ci-dessous), dans l'ordre noyau puis optionnels.
   Les contradictions entre rôles sont notées au fil de l'eau, pas
   arbitrées sur-le-champ.
3. **Passe de synthèse** : restitution des convergences, des
   contradictions et des questions ouvertes ; le porteur arbitre ou
   reporte explicitement. Les arbitrages deviennent des décisions
   tracées (`decision-recording`).

## Les points de vue

### Noyau — toujours présents

Ces six rôles sont interrogés pour tout projet, quelle que soit sa
taille. Alléger leurs questions est permis ; les sauter ne l'est pas.

#### 1. Patron (vision et responsabilité)

Posture : celui qui porte le projet et répond de son existence.

1. Pourquoi ce projet, pourquoi maintenant ? Que se passe-t-il si on
   ne le fait pas ?
2. À quoi ressemble le succès dans un an ? Et l'échec acceptable ?
3. Qui est le bénéficiaire principal, et qui paie — si ce n'est pas
   la même personne, pourquoi paierait-elle ?
4. Quelles sont les trois choses que ce projet ne doit jamais devenir ?
5. Quelle est la contrainte non négociable : date, budget, périmètre,
   qualité ? Laquelle cédera en premier si ça coince ?
6. Qui décide en cas de désaccord, et qui peut arrêter le projet ?
7. Qu'est-ce que tu sais de ce domaine que les concurrents ou les
   alternatives actuelles font mal ?
8. Si tu ne pouvais livrer qu'une seule capacité, laquelle, et pour qui ?

#### 2. Utilisateur (besoin réel)

Posture : la personne qui utilisera le système au quotidien, y compris
maladroitement, pressée, ou pour la première fois.

1. Raconte la dernière fois que tu as eu ce problème : où, quand,
   avec quoi, et comment tu t'en es sorti.
2. À quelle fréquence ce besoin revient-il ? Qu'est-ce qui le déclenche ?
3. Qu'utilises-tu aujourd'hui à la place, et qu'est-ce qui t'y agace
   le plus ?
4. Quelle est la première chose que tu veux voir ou faire en ouvrant
   l'outil ?
5. Qu'est-ce qui te ferait abandonner en cours de route ?
6. Quelles erreurs peux-tu commettre, et comment veux-tu t'en apercevoir
   et les corriger ?
7. Dans quel contexte réel l'utiliseras-tu : appareil, connexion,
   bruit, gants, faible lumière, langue ?
8. Qu'est-ce qui doit rester possible sans compte, sans connexion,
   sans aide ?
9. Comment sauras-tu que ça a marché ? Qu'est-ce que tu attends comme
   confirmation ?

#### 3. Développeur (faisabilité)

Posture : celui qui construira et maintiendra, et qui paiera les
angles morts en nuits de débogage.

1. Quelles sont les données cœur, qui en est la source de vérité, et
   que se passe-t-il si deux sources se contredisent ?
2. Quelles intégrations externes sont indispensables, et que fait le
   système quand chacune tombe ?
3. Quels volumes réels : utilisateurs, objets, requêtes, fichiers —
   aujourd'hui et à l'horizon visé ?
4. Quelles opérations doivent être instantanées, lesquelles peuvent
   être différées ?
5. Qu'est-ce qui est imposé techniquement (existant, hébergement,
   compétences) et qu'est-ce qui est libre ?
6. Où sont les concurrences possibles : deux actions simultanées sur
   la même ressource, qui gagne, comment l'autre est-il informé ?
7. Comment testera-t-on que ça marche : quelles données d'essai,
   quels environnements ?
8. Qu'est-ce qui sera le plus coûteux à changer dans deux ans si on
   le décide mal aujourd'hui ?

#### 4. Responsable sécurité (risques)

Posture : celui qui imagine l'abus, la fuite et l'erreur humaine
avant qu'ils arrivent.

1. Quelles données, si elles fuitaient demain, feraient le plus de mal,
   et à qui ?
2. Qui doit pouvoir faire quoi — et surtout, qui ne doit pas pouvoir
   faire quoi ?
3. Comment les comptes sont-ils créés, récupérés, fermés ? Que se
   passe-t-il quand quelqu'un part de l'organisation ?
4. Quels abus sont plausibles : usurpation, spam, fraude, scraping,
   déni de service, contournement d'un quota ou d'un paiement ?
5. Quelles actions doivent laisser une trace : qui a fait quoi, quand,
   et qui peut consulter ces traces ?
6. Quels secrets le système manipule-t-il (clés, jetons, mots de
   passe), où vivent-ils, qui y a accès ?
7. Que se passe-t-il en cas d'incident : qui est prévenu, qui décide
   de couper, comment les utilisateurs sont-ils informés ?
8. Quelles dépendances externes voient passer les données, et sous
   quelles conditions ?

#### 5. Chef de produit (cohérence)

Posture : celui qui garde le périmètre cohérent et dit non pour
protéger le oui.

1. Quelle est la promesse en une phrase, et à qui s'adresse-t-elle ?
2. Quelles capacités sont le cœur, lesquelles sont des conforts,
   lesquelles sont explicitement hors périmètre ?
3. Dans quel ordre livre-t-on pour apprendre le plus tôt possible si
   l'hypothèse centrale tient ?
4. Quels indicateurs diront que ça marche, et à partir de quel seuil
   change-t-on de cap ?
5. Quelles demandes futures prévisibles faut-il refuser dès maintenant
   pour ne pas peindre le produit dans un coin ?
6. Comment les retours utilisateurs seront-ils recueillis, triés,
   arbitrés ?
7. Qu'est-ce qui différencie ce produit des alternatives, y compris
   l'alternative « ne rien faire » ?
8. Quelle est la durée de vie visée : outil jetable, produit durable,
   plateforme ?

#### 6. UX designer (expérience)

Posture : celui qui suit le parcours réel, y compris ses frictions.

1. Quel est le parcours principal, de l'intention au résultat, en
   combien d'étapes ?
2. Que voit un nouvel utilisateur dans les trente premières secondes ?
   Que comprend-il sans explication ?
3. Quels sont les états vides, les états d'erreur, les états
   d'attente — que disent-ils, que proposent-ils ?
4. Quelles actions sont irréversibles, et comment sont-elles
   protégées ou rendues réversibles ?
5. Quelles contraintes d'accessibilité et de langue : handicaps,
   âges, niveaux de lecture, langues, sens d'écriture ?
6. Sur quels appareils et tailles d'écran le parcours doit-il rester
   fluide, et que dégrade-t-on proprement sur les autres ?
7. Quel ton emploie le produit, notamment quand il annonce un refus
   ou une erreur ?
8. Où l'utilisateur peut-il se tromper de chemin, et comment
   retrouve-t-il la sortie ?

### Renfort conditionnel

#### Juriste — dès que des données sensibles, des engagements ou de
l'argent sont en jeu

À activer si le projet manipule des données personnelles sensibles,
des mineurs, de la santé, des paiements, des contenus de tiers, ou
prend des engagements contractuels envers ses utilisateurs.

1. Quelles données personnelles sont collectées, sur quelle base, et
   combien de temps sont-elles conservées ?
2. Quels droits les personnes peuvent-elles exercer (accès,
   rectification, suppression, opposition) et comment, concrètement ?
3. Quels engagements prenons-nous envers les utilisateurs : disponibilité,
   remboursement, délais, responsabilité en cas de perte ?
4. À qui appartiennent les contenus, les données et le code produits
   dans le cadre du projet ?
5. Quelles réglementations sectorielles s'appliquent, et qui les a
   vérifiées ?
6. Quels contrats encadrent les fournisseurs et sous-traitants qui
   touchent aux données ?
7. Que faut-il afficher ou faire accepter avant le premier usage ?
8. Quels sujets exigent un avis professionnel avant de continuer ?

L'agent signale les sujets juridiques ; il ne rend pas d'avis de droit.

### Rôles optionnels — selon le projet

Chaque rôle ci-dessous s'active sur un critère explicite, décidé en
passe de qualification et tracé. Ne pas les activer tous par défaut :
une table trop grande dilue l'attention. Ne pas les oublier quand le
critère est rempli.

#### Comptable

*Activer si* : facturation, abonnements, commissions, TVA, rapprochement
avec un outil comptable, ou dépenses récurrentes significatives.

1. Qu'est-ce qui est vendu, à quel prix, avec quelle TVA, et quand
   l'argent est-il réellement encaissé ?
2. Quelles pièces doivent être produites : factures, avoirs, reçus,
   exports pour la comptabilité ?
3. Que se passe-t-il en cas de remboursement, d'impayé, de rétractation ?
4. Quels coûts récurrents le projet crée-t-il, et qui les suit ?
5. Quelles données financières doivent être conservées, combien de
   temps, sous quelle forme probante ?
6. Qui peut voir les chiffres, qui peut les modifier, qui les valide ?

#### Client (acheteur, distinct de l'utilisateur)

*Activer si* : celui qui paie ou décide l'achat n'est pas celui qui
utilise (B2B, prescripteur, administration, parent).

1. Pourquoi achèterais-tu ceci plutôt que l'alternative actuelle ?
2. Qui d'autre doit dire oui avant l'achat, et sur quels critères ?
3. Qu'est-ce qui te ferait résilier ou ne pas renouveler ?
4. Quelles garanties exiges-tu : support, délais, réversibilité,
   export de tes données ?
5. Comment évalues-tu le retour : quel chiffre regardes-tu, à quelle
   fréquence ?
6. Qu'est-ce que tes utilisateurs te reprocheront si l'outil est mauvais ?

#### Responsable marketing

*Activer si* : acquisition d'utilisateurs, notoriété, contenu public,
référencement, campagnes.

1. Comment les premiers utilisateurs découvriront-ils le produit ?
2. Quel message, en une phrase, pour quelle audience précise ?
3. Quels canaux sont réalistes avec les moyens disponibles, et
   lesquels sont des fantasmes ?
4. Qu'est-ce qui donne envie de revenir, et de recommander ?
5. Quelles pages ou contenus publics doivent exister avant le lancement ?
6. Comment mesure-t-on l'acquisition, et quel coût par utilisateur est
   soutenable ?
7. Quelles promesses marketing le produit doit-il absolument tenir ?

#### Investisseur

*Activer si* : financement externe, associé qui apporte des fonds, ou
simplement besoin de vérifier qu'on n'investit pas dans le vent —
y compris quand l'investisseur est le porteur lui-même.

1. Combien faut-il investir, jusqu'à quel jalon, et que prouve ce jalon ?
2. Quelles hypothèses, si elles sont fausses, tuent le projet ?
   Comment et quand le saura-t-on ?
3. Quelle est la taille réaliste du marché accessible, pas du marché
   théorique ?
4. Qu'est-ce qui empêche un acteur établi de copier ceci en un trimestre ?
5. Quand le projet couvre-t-il ses coûts, selon quelles hypothèses
   chiffrées ?
6. Quels sont les scénarios pessimiste, central, optimiste — et que
   fait-on dans chacun ?
7. Qu'est-ce qui te ferait arrêter de financer, et à quel signal ?

#### Responsable opérations / mise en production

*Activer si* : service en ligne, utilisateurs dépendants de la
disponibilité, déploiements fréquents, données à sauvegarder.

1. Quels environnements faut-il, et qui peut déployer où ?
2. Comment déploie-t-on, comment revient-on en arrière, en combien
   de temps ?
3. Que supervise-t-on, quelles alertes réveillent qui, à quelles heures ?
4. Quelles sauvegardes, restaurées comment, testées quand ?
5. Quelles fenêtres de maintenance sont acceptables pour les utilisateurs ?
6. Que se passe-t-il si l'hébergeur ou un fournisseur critique tombe
   un vendredi soir ?
7. Comment les mises à jour atteignent-elles chaque surface
   (web, mobile, desktop) sans casser les données ?

#### Support client

*Activer si* : utilisateurs externes, volume de demandes prévisible,
engagements de réponse.

1. Quelles questions les utilisateurs poseront-ils le plus, et
   lesquelles le produit devrait-il empêcher ?
2. Par quels canaux demande-t-on de l'aide, avec quel délai promis ?
3. De quelles informations le support a-t-il besoin pour diagnostiquer
   sans demander les secrets de l'utilisateur ?
4. Quelles actions le support peut-il faire à la place de l'utilisateur,
   et avec quelles traces ?
5. Comment les demandes récurrentes remontent-elles au produit ?
6. Que se passe-t-il hors des heures de support ?

#### Responsable données

*Activer si* : données métier volumineuses, statistiques, rapports,
exports, qualité de données critique, migration depuis un existant.

1. Quelles sont les entités cœur, leurs identifiants, leur cycle de vie ?
2. Quelle est la source de vérité pour chaque donnée, et qui peut la
   corriger ?
3. Quelles données doivent être historisées, lesquelles peuvent être
   écrasées ?
4. Quels rapports et exports sont réellement utilisés, par qui, pour
   décider quoi ?
5. Comment détecte-t-on une donnée fausse, doublonnée, orpheline ?
6. Quelles données existantes faut-il reprendre, nettoyer, abandonner ?

#### Responsable conformité

*Activer si* : secteur régulé, obligations d'audit, certifications,
clients exigeant des preuves de conformité.

1. Quelles obligations s'appliquent, issues de quels textes ou contrats ?
2. Quelles preuves faut-il pouvoir produire, à qui, à quelle fréquence ?
3. Qui est responsable de chaque obligation, nommément ?
4. Quels contrôles sont automatisables, lesquels restent manuels ?
5. Que se passe-t-il en cas de non-conformité découverte : qui est
   informé, dans quel délai ?
6. Quelles échéances réglementaires structurent le calendrier ?

## Synthétiser les contradictions

Les rôles se contredisent normalement : le patron veut vite, la
sécurité veut lentement, l'utilisateur veut simple, le développeur
voit la complexité. La contradiction est un résultat, pas un défaut
de l'interview. Traitement :

1. **Formuler** chaque contradiction en deux positions attribuées :
   « Le patron exige un lancement en mars ; les opérations signalent
   qu'aucune supervision n'existera avant avril. »
2. **Chiffrer** quand c'est possible : coût, délai, risque, nombre
   d'utilisateurs concernés. Une contradiction chiffrée s'arbitre ;
   une contradiction d'humeur s'enlise.
3. **Proposer des options**, pas un vainqueur : lancer en mars sans
   supervision avec risque assumé ; décaler ; lancer sur un périmètre
   réduit supervisable. Chaque option dit ce qu'elle sacrifie.
4. **Faire arbitrer** par le porteur (`human-in-the-loop`). L'agent ne
   tranche jamais seul une contradiction entre rôles.
5. **Tracer** l'arbitrage comme décision (`decision-recording`) avec
   les positions écartées : elles serviront si le contexte change.
6. **Reporter explicitement** ce qui ne peut pas être arbitré faute
   d'information : question ouverte, responsable, échéance, et phase
   du cadrage où elle devra être fermée.

Contradictions fréquentes à guetter : périmètre contre délai, simplicité
contre puissance, collecte de données contre privacy, automatisation
contre contrôle humain, gratuité contre modèle économique, lancement
rapide contre conformité.

## Compte rendu

À l'issue de chaque passe, produire :

- les réponses structurées par rôle, en distinguant faits, opinions,
  hypothèses et décisions ;
- le registre des questions ouvertes à jour ;
- la liste des contradictions et leur état (arbitrée / reportée) ;
- les hypothèses nouvelles à valider ;
- la prochaine étape proposée et ce qu'elle attend du porteur.

Le compte rendu est relu et corrigé par le porteur avant d'alimenter
les phases suivantes du cadrage.

## Contraintes

- Ne pas inventer de réponses, d'utilisateurs, de chiffres ou de
  contraintes.
- Ne pas poser de question dont la réponse est dans une source
  accessible non encore lue.
- Ne pas transformer l'interview en spécification : on comprend le
  besoin, on ne dessine pas encore la solution en détail
  (`requirements-analysis` prend le relais pour clarifier les exigences).
- Ne pas rendre d'avis juridique, comptable ou fiscal : signaler les
  sujets à faire valider par un professionnel.
- Respecter la policy `human-in-the-loop` pour tout arbitrage.

## Résultat attendu

- Un compte rendu d'interview structuré par point de vue.
- Un registre de questions ouvertes vivant, avec responsables.
- Des contradictions formulées, chiffrées si possible, arbitrées ou
  reportées explicitement.
- Des hypothèses identifiées comme telles, prêtes pour le registre
  d'hypothèses du cadrage.
