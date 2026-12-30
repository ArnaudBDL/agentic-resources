# 16 — Dépannage

## Objet

Ce chapitre rassemble les problèmes fréquents et les premiers réflexes : symptômes connus, journaux à consulter, procédures de reprise. Le détail opérationnel au quotidien vit dans le runbook, auquel ce chapitre renvoie.

## Problèmes fréquents

| Symptôme | Cause probable | Première vérification |
|---|---|---|
| [symptôme observable] | [cause connue] | [contrôle générique] |
Question guide : chaque incident passé a-t-il laissé une ligne ici ou dans le runbook ?

## Journaux à consulter

| Situation | Journal | Ce qu'on y cherche |
|---|---|---|
| [erreur applicative] | [journal applicatif] | [trace de l'erreur, horodatage] |
| [page inaccessible] | [journal du reverse proxy] | [codes de réponse, cible injoignable] |

## Commandes utiles

```bash
[commande générique d'état des services]
[commande générique de consultation des journaux récents]
```
Placeholders uniquement : aucun hôte, utilisateur ou chemin réel.

## Procédures de reprise

- [Redémarrage propre d'un service : étapes génériques]
- [Restauration depuis sauvegarde : renvoi au chapitre 06]
- [Retour arrière de version : renvoi au chapitre 14]
- [Escalade : qui prévenir, par quel canal, à partir de quel seuil]

## Après l'incident

- [Note d'incident : où elle est écrite, ce qu'elle contient]
- [Mise à jour de ce chapitre ou du runbook avec ce qui a été appris]

## Bonnes pratiques

- Écrire le symptôme comme l'utilisateur le voit, pas comme le technicien le diagnostique.
- Après chaque incident, ajouter la ligne qui aurait fait gagner du temps.
- Tenir le runbook (`troubleshooting-runbook-template`) comme mémo d'exploitation détaillé.

## Références

- Chapitre 15 — Monitoring et journaux
- Gabarit `troubleshooting-runbook-template`
- Chapitre 14 — Déploiement (rollback)
