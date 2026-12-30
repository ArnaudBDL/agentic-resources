# Outils de sécurité : cadre pour les projets créés

> Statut : draft / experimental, non éprouvé. À valider sur un premier usage réel.

Comment outiller la sécurité d'un projet créé avec la bibliothèque : scan de secrets,
suivi des dépendances, analyse statique orientée sécurité, et checklist proportionnée
au risque réel du projet.

## Principes
- Proportionner l'effort au risque : données sensibles ou non, exposition publique ou non.
- Automatiser ce qui peut l'être (scans, alertes) ; garder l'humain sur les décisions.
- Aucun outil ne remplace la relecture des changements d'authentification et de droits.
- Référentiels ASVS/NIST selon le projet, choisis à l'interview, pas imposés partout.

## Outillage de base
- Scan de secrets avant commit et dans la CI du projet créé ; un secret détecté se révoque, pas seulement se supprime.
- Suivi des vulnérabilités de dépendances avec alertes ; mises à jour par lots bornés.
- Analyse statique orientée sécurité de la stack, niveau convenu à l'interview.
- En-têtes et configuration de production relus avant le premier déploiement.

## Données et accès
- Secrets en variables d'environnement ou coffre ; .env.example ne contient que des clés vides.
- Droits au plus juste partout : base de données, fichiers, services, outils des agents.
- Journalisation sans secret ni donnée personnelle ; conservation bornée.
- Sauvegardes chiffrées si données sensibles, restauration testée.

## Réaction
- Procédure écrite : qui est prévenu, quoi révoquer, comment communiquer.
- Un incident se documente après coup dans docs/ : cause, correction, prévention.
- Feu vert humain avant tout déploiement correctif en production, même urgent, sauf procédure d'urgence convenue.

## Limites
- Ne remplace ni un audit de sécurité ni un test d'intrusion quand le risque l'exige.
- Draft : éprouver la checklist sur un premier projet exposé.

## Exemple générique
- Scan de secrets actif avant commit : un jeton collé par erreur est bloqué puis révoqué.
- Alertes de dépendances suivies chaque semaine, mises à jour par lots bornés.
- Checklist relue avant le premier déploiement public, écarts tracés.
- Procédure d'incident écrite avant d'en avoir besoin.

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
