---
name: tauri
description: >-
  Construire ou faire évoluer une application desktop Tauri (front web + cœur Rust, permissions natives minimales) quand le projet cible le poste de travail. / Build or evolve a Tauri desktop application (web front-end plus Rust core, minimal native permissions) when a project targets the desktop.
status: draft
maturity: experimental
---

# Tauri : application desktop légère

> Statut : draft / experimental, non éprouvé sur un projet réel. À valider avant usage répété.

## Objectif
Guider la création d'une application desktop Tauri dans l'architecture imposée du dépôt :
front web organisé en pages/features/shared/layouts, cœur Rust réduit aux commandes natives
nécessaires, permissions accordées au plus juste. S'utilise avec le starter desktop Tauri,
sans le remplacer.

## Entrées
- Plateformes cibles (Windows, macOS, Linux) et installeurs attendus
- Framework du front web choisi à l'interview et son architecture
- Accès natifs requis : fichiers, réseau, notifications, raccourcis, etc.
- Besoin de mises à jour automatiques et de signature des binaires
- Données locales : emplacement, chiffrement éventuel, sauvegarde

## Instructions
- 1. Partir du starter desktop Tauri ; ne pas restructurer la racine imposée (.git/.ai/app/docker/docs).
- 2. Lister les commandes natives nécessaires avant de coder : une commande = une capacité, typée des deux côtés.
- 3. Accorder les permissions natives au plus juste, capacité par capacité ; toute permission large se justifie par écrit.
- 4. Garder la logique métier dans le front ou un cœur testable ; le Rust ne contient que le pont natif et ce qui exige le natif.
- 5. Ne jamais exposer au front un accès fichier ou shell générique : des commandes métier bornées uniquement.
- 6. Valider toutes les entrées des commandes côté Rust, comme une API publique.
- 7. Gérer les erreurs natives en messages compréhensibles, sans chemins ni détails sensibles dans l'interface.
- 8. Versions : placeholders <version> jusqu'à l'interview, puis épinglées dans les manifestes front et Rust.
- 9. Tester les commandes Rust unitairement et le front avec le pont natif simulé.
- 10. Préparer la signature et les mises à jour dès le cadrage si distribution publique ; feu vert humain avant publication.
- 11. Documenter les commandes de build par plateforme dans docs/commands.md.
- 12. Vérifier le comportement hors-ligne : l'application doit dire ce qui ne fonctionne pas sans réseau.

## Vérification
- Build de développement lancé sur au moins une plateforme cible
- Permissions relues : chacune correspond à une commande utilisée
- Commande native appelée avec une entrée invalide : rejet propre
- Front testé avec pont simulé ; commandes Rust testées unitairement
- Installeur produit localement et installé sur une machine propre si possible

## Limites
- Ne couvre ni la signature/notarisation en détail ni la publication sur les stores.
- Le front reste un projet web : ses conventions (layouts, SCSS, composants partagés) s'appliquent.
- Draft non éprouvé : premier projet à valider de bout en bout avant généralisation.

## Quand l'utiliser, quand s'abstenir
- Utiliser : outil métier de poste, accès fichiers locaux, hors-ligne, binaire léger.
- S'abstenir : simple site vitrine, application qui doit vivre dans le navigateur, équipe sans capacité Rust minimale pour le pont natif.
- Comparer avec Electron à l'interview : poids, écosystème, compétences disponibles.
- Le choix du shell se trace en MADR avec les plateformes cibles.

## Exemple générique de déroulé
- 1. Le front demande « exporter le rapport » ; une commande Rust bornée écrit le fichier choisi par l'utilisateur.
- 2. La permission fichiers est limitée aux dossiers choisis via le sélecteur natif.
- 3. Entrée invalide : la commande rejette avec un message clair, rien n'est écrit.
- 4. Le test unitaire Rust couvre le rejet ; le front est testé avec le pont simulé.

## Erreurs fréquentes
- Exposer une commande générique « exécuter » ou « lire n'importe quel fichier ».
- Accorder toutes les permissions par défaut pour aller plus vite.
- Mettre la logique métier dans le Rust alors qu'elle doit rester testable côté front.
- Oublier la signature des binaires jusqu'à la veille de la distribution.
- Ne tester que sur sa propre plateforme.

## Promotion hors draft
- Éprouver sur un projet réel distribué au moins en interne, installeur compris.
- Consigner les écarts et corriger ce skill avant promotion.
- Promotion sur décision humaine, statut mis à jour dans le registry.
