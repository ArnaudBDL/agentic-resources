# Professions libérales — Acquisition et qualification (socle)

Statut : draft / experimental, exemples génériques, aucun
projet réel. S'applique pendant le cadrage (BOOTSTRAP),
en complément des conventions — jamais à leur place.
Les transverses RBAC et RGPD/sécurité vivent en
conventions/policies, pas en companions.

Socle transverse de l'offre professions libérales : ce
n'est pas une convention générale. Renvoie aux
conventions existantes, ne les recopie pas :
`conventions/general/frontend-experience.md` (formulaires,
états), `conventions/general/backend-services.md`
(services, files de jobs, notifications),
`conventions/general/security.md` (anti-bot, rate-limit),
`conventions/general/seo-geo.md` (référencement local,
consentement, mesure).

## Formulaire de qualification

- Champs : situation, enjeu, délai, budget indicatif si
  pertinent pour la profession ; identité et contact en
  dernier, après la valeur perçue.
- Étapes courtes, sauvegarde de brouillon, reprise par
  lien signé ; jamais de champ sans décision associée.
- Réponse immédiate : accusé, délai de réponse annoncé,
  prochaine étape (rendez-vous ou rappel).

## Anti-curieux

- Questions de tri qui écartent les demandes hors cible
  (zone, type de dossier, seuil d'enjeu) avec sortie
  polie et orientation éventuelle.
- Anti-bot et rate-limit selon la convention sécurité ;
  pas de captcha agressif sur un parcours haut de gamme.

## Rendez-vous, rappels, relances

- Prise de rendez-vous en ligne sur les créneaux du
  cabinet, confirmation et rappels automatiques
  (email, SMS si consenti), report/annulation par lien.
- Relance unique et espacée des demandes qualifiées sans
  réponse ; arrêt immédiat sur refus ou silence prolongé.
- Chaque message porte le mémo anti-phishing du compte
  quand un compte existe (convention identité).

## Mesure et consentement

- Mesure du parcours (visite → demande → rendez-vous →
  client) sans donnée identifiante dans l'analytics.
- Consentement cookies et prospection conformes à la
  convention SEO/GEO ; mentions légales et politique de
  confidentialité validées par le cabinet.

## Anti-patterns

- Formulaire « contact » générique sans qualification.
- Promesses de résultat, compteurs de rareté fabriqués,
  avis clients non vérifiés.
- Relances automatiques insistantes : incompatibles avec
  le positionnement et, souvent, la déontologie.
