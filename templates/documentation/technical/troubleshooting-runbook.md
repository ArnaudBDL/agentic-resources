# Runbook d'exploitation — [nom du projet]

## Objet

Mémo d'exploitation du projet : les gestes et diagnostics du quotidien,
écrits pour être suivis sous pression, y compris par quelqu'un qui ne
connaît pas le système par cœur. Il complète le chapitre 16
(troubleshooting) de la documentation numérotée, qui donne les problèmes
fréquents et les premiers réflexes ; ce runbook donne le détail
opérationnel.

Règles de tenue :

- commandes génériques avec placeholders (`[service]`, `[environnement]`) :
  aucun hôte, utilisateur, chemin ou secret d'un environnement réel ;
- chaque fiche suit la même structure : symptôme, diagnostic,
  résolution, prévention ;
- après chaque incident, on ajoute ou corrige la fiche qui aurait fait
  gagner du temps, et on date la vérification ;
- les valeurs sensibles vivent dans le gestionnaire de secrets, jamais
  ici (policy `secrets-hygiene-policy`).

## Accès et prérequis

- Environnements concernés : [liste, renvoi au chapitre 07]
- Accès nécessaires pour exploiter : [rôles et canal d'obtention, sans
  compte nominatif]
- Outils requis en local : [client, CLI, accès réseau…]
- Tableaux de bord et journaux de référence : [renvoi au chapitre 15]

## Commandes de base

Gestes fréquents, en générique. Adapter les placeholders à
l'environnement visé avant exécution, et vérifier l'environnement ciblé
avant toute commande qui modifie un état.

```bash
# État des services
[commande générique d'état des services]

# Journaux récents d'un service
[commande générique de consultation des journaux] [service]

# Redémarrage propre d'un service
[commande générique de redémarrage] [service]

# Version actuellement déployée
[commande générique d'affichage de la version]

# Espace disque et ressources
[commande générique d'état des ressources]
```

## Fiches d'incident

Copier ce gabarit pour chaque situation connue. Un symptôme se décrit
comme l'utilisateur ou la supervision le voit, pas comme le technicien
le diagnostique.

### [Symptôme observable, en une phrase]

- **Contexte** : [quand cela arrive, environnements concernés, impact
  utilisateur]
- **Diagnostic** :
  1. [Premier contrôle, le plus rapide et le moins risqué]
  2. [Journal à consulter et ce qu'on y cherche]
  3. [Contrôle qui confirme ou écarte la cause probable]
- **Résolution** :
  1. [Étape de résolution, commande générique si applicable]
  2. [Vérification que le service est rétabli]
  3. [Communication à faire : qui prévenir, quel message]
- **Prévention** : [ce qui évitera la récidive, ou « aucune connue »]
- **Escalade** : [à partir de quand et vers quel rôle on escalade]
- Dernière vérification : [date]

### Exemple de fiche (à remplacer par les situations réelles)

### L'application répond lentement ou par intermittence

- **Contexte** : [production, heures de pointe, impact : pages lentes]
- **Diagnostic** :
  1. [Vérifier l'état des services et les ressources]
  2. [Consulter les journaux applicatifs sur la période]
  3. [Vérifier les files d'attente et les traitements planifiés en
     cours]
- **Résolution** :
  1. [Redémarrer le service saturé si le diagnostic le confirme]
  2. [Vérifier les temps de réponse et les journaux]
  3. [Prévenir le rôle responsable si l'impact a été visible]
- **Prévention** : [alerte de saturation, renvoi au chapitre 15]
- **Escalade** : [si la lenteur persiste après redémarrage]
- Dernière vérification : [date]

## Opérations planifiées

| Opération | Fréquence | Procédure | Vérification |
|---|---|---|---|
| [sauvegarde] | [rythme] | [renvoi chapitre 06] | [restauration testée, date] |
| [mise à jour système] | [rythme] | [étapes génériques] | [services et journaux] |
| [renouvellement de certificat] | [automatique / rythme] | [renvoi chapitre 09] | [expiration vérifiée] |
| [purge des journaux et fichiers temporaires] | [rythme] | [étapes génériques] | [espace libéré] |

## Déploiement et retour arrière (rappel)

- Procédure complète : chapitre 14 de la documentation.
- Version précédente conservée jusqu'à validation : [où et comment la
  réactiver, en générique]
- Conditions de retour arrière : [seuils ou symptômes déclencheurs]

## Contacts et escalade

| Rôle | Périmètre | Canal | Délai de réponse visé |
|---|---|---|---|
| [exploitant] | [premier niveau] | [canal] | [délai] |
| [responsable technique] | [escalade] | [canal] | [délai] |
| [hébergeur / prestataire] | [infrastructure] | [canal de support] | [selon contrat] |

Aucune coordonnée personnelle dans ce tableau : des rôles et des canaux.

## Journal des incidents

| Date | Symptôme | Cause | Résolution | Fiche mise à jour |
|---|---|---|---|---|
| [date] | [symptôme] | [cause confirmée] | [action] | [oui / non] |

## Bonnes pratiques

- Vérifier l'environnement ciblé avant toute commande qui modifie un
  état ; le doute impose l'arrêt et la confirmation.
- Diagnostiquer avant de redémarrer : un redémarrage sans diagnostic
  détruit les traces et reporte le problème.
- Noter l'incident le jour même, même brièvement ; la fiche se complète
  ensuite à froid.
- Tester les procédures de reprise (restauration, retour arrière) à
  froid, et dater le test.
- Garder ce runbook accessible hors du système qu'il décrit : il doit
  rester lisible quand l'application ne répond plus.

## Références

- Chapitre 16 — Dépannage de la documentation du projet.
- Chapitres 06, 09, 14 et 15 : sauvegarde, reverse proxy, déploiement,
  monitoring.
- Convention `documentation-convention` et policy
  `secrets-hygiene-policy` de la bibliothèque.
