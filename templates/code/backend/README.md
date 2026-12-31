# Backend Code Templates

Snippets de code backend en couches (contrôleur, service, dépôt, validation, erreurs) à adapter à la stack du projet.

Statut : draft / experimental, non testé sur un projet réel.
Ressource de création de projet : à copier puis adapter,
jamais à appliquer en écrasant un existant sans diff et
feu vert humain.

## Usage

Copier le snippet utile dans l'application backend du projet,
renommer selon le domaine, puis brancher : route, validation,
service, dépôt, réponse. Les snippets montrent la forme
imposée — couches séparées, une responsabilité par fichier —
pas un framework particulier ; les transposer à la stack
choisie (Symfony, Express, Go) en gardant les frontières.

## Racine de projet imposée

```text
.git/    historique et configuration Git
.ai/     notes de travail de l'agent
app/    l'application, mono (apps/<nom>/ si multi justifié)
docker/  services et environnements
docs/    documentation, aide-mémoire de commandes
```

Cette ressource se place dans cette racine sans la contredire ;
si le projet cible a déjà une organisation cohérente différente,
signaler l'écart et demander un arbitrage plutôt que déplacer.

## Structure fournie

```text
snippets/
  controller.md   entrée HTTP mince, délègue au service
  service.md      règles métier, transactions
  repository.md   accès données, requêtes nommées
  validation.md   entrées validées aux frontières
  errors.md       erreurs métier et réponses HTTP
```

Chaque snippet est un squelette commenté, pas du code prêt
à coller sans relecture.

## Placeholders et versions

Les versions de stack sont choisies à l'interview du projet.
Tant qu'elles ne sont pas tranchées, écrire `<version>` dans
les fichiers copiés et poser la question ; ne jamais figer
une version devinée. Remplacer aussi `<projet>`, `<service>`
et les noms génériques par ceux du projet réel, dans le
projet seulement — cette ressource reste générique.

## Décisions d'interview

- Stack et version (`<version>`) ; style d'API (REST par
  défaut) et format d'erreur commun.
- Authentification : login = e-mail unique, mémo anti-phishing
  sur l'entité User retranscrit dans les e-mails, genre
  optionnel selon l'application.
- Niveau de sécurité ASVS/NIST visé et journalisation admise.

## Commandes

- Lancer les tests du module copié dès le branchement.
- Vérifier la route dans la table de routage du projet.
- Documenter l'endpoint ajouté dans `docs/`.

Reporter les commandes retenues dans l'aide-mémoire de
commandes du projet (`docs/`), une par ligne avec leur effet.

## Limites

- Ne pas mettre de règle métier dans le contrôleur ni de
  requête dans le service.
- Ne pas exposer une entité brute en réponse d'API ; passer
  par une représentation explicite.
- Les snippets ne remplacent pas les conventions de stack.

- Aucun secret dans les fichiers copiés ; `.env.dist` ne
  contient que des clés vides.
- Génération non destructive : diff avant écrasement, fichier
  à retirer vidé en n'y laissant que le repère unique de
  suppression (`TODO` + `: supprimer le fichier`), seul
  contenu, rien d'autre, pas supprimé.
- Feu vert humain avant push, publication ou déploiement.
- Exemples génériques uniquement ; aucun projet réel cité.
- Suivi des tâches dans GitHub, visible dans l'éditeur.
