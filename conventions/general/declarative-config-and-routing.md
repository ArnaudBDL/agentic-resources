---
name: declarative-config-and-routing
description: config/ déclaratif uniquement, aucune exécution ; routes uniquement dans config/routes ; exécution dans src/ (bootstrap, services).
status: draft
maturity: experimental
---

# Convention — Configuration déclarative et routage

## `config/` déclaratif uniquement, aucune exécution

- `config/` ne contient que **valeurs et déclarations** : objets,
  constantes, listes, correspondances. Aucun effet de bord à
  l'import : pas de connexion base de données, pas d'écoute réseau,
  pas d'écriture fichier, pas d'appel de service, pas de lecture
  qui échoue si l'environnement est absent au-delà des valeurs par
  défaut déclarées.
- Un fichier `config/database.*` déclare paramètres et options ;
  il **n'ouvre jamais la connexion**. La connexion s'ouvre dans
  `src/` (bootstrap / service dédié), explicitement, au démarrage.
- De même `config/app.*`, `config/mail.*`, etc. déclarent ; les
  services de `src/` exécutent. Secrets par l'environnement
  (`.env`, jamais commité), `.env.example` à clés vides.

## Routes uniquement dans `config/routes`

- Toutes les routes se déclarent dans `config/routes` (fichier ou
  dossier `config/routes/` découpé par surface : site, admin, api
  si le volume l'exige). **Jamais `src/Routes`, `src/routes` ni
  équivalent** comme lieu de déclaration.
- La déclaration est lisible et vérifiable : méthode, chemin,
  contrôleur/action, nom de route, gardes. Toute la navigation du
  projet doit s'y retrouver ; une route cachée ailleurs est un
  défaut bloquant.
- Les contrôleurs vivent dans `src/` (couche controllers ou
  équivalent stack) ; la route les référence, elle ne contient pas
  la logique.
- Framework à routage par attributs/annotations imposé (ex.
  Symfony) : les attributs restent la déclaration du framework,
  mais un index lisible des routes est maintenu/généré et vérifié
  (`config/routes` ou commande de listage documentée) ; écart
  tracé au profil, jamais silencieux.

## `src/` structuré, jamais plat

Couches obligatoires selon la stack — `controllers/`,
`services/`, `models/` (ou équivalents : `Controller/`,
`Service/`, `Entity/`+`Repository/` en Symfony…) — présentes et
utilisées. Un `src/` plat, ou vidé de ses couches (logique dans
les routes, les vues ou le fichier de démarrage), est bloquant.
Le fichier de démarrage ne fait que démarrer (bootstrap).
