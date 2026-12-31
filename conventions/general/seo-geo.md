---
name: seo-geo
description: Convention SEO / GEO, partage social, mesure et publicité
status: draft
maturity: experimental
---

# Convention SEO / GEO, partage social, mesure et publicité

## Objectif

Tout projet avec des pages publiques est trouvable, partageable et
mesurable dès la génération : SEO technique, partage social
(OpenGraph / Twitter Card), données structurées JSON-LD, GEO
(visibilité dans les réponses des moteurs IA), mesure et publicité
avec consentement, présence locale et confiance. Quelle que soit la
stack (vues serveur, front à composants, CMS) ; la déclinaison par
stack vit dans le README de chaque starter web et dans le composant
`head` réutilisable (`templates/code/frontend/layouts/head.html`).

## Niveau décidé à l'initialisation

Question obligatoire si le brief est muet (projets avec pages
publiques) : **quel niveau SEO/GEO, quels robots IA, quelle mesure
et quelle publicité ?** Si le brief tranche déjà, ne pas reposer et
enchaîner. Sans préférence exprimée, les **défauts raisonnables**
ci-dessous s'appliquent et sont tracés dans le profil du projet :

- **SEO de base toujours** : title/description uniques, canonical,
  OpenGraph/Twitter Card avec image par défaut, JSON-LD
  Organization + WebSite + BreadcrumbList, `robots.txt`,
  `sitemap.xml` généré, favicon et manifest. Ce socle ne se négocie
  pas, même pour un petit site : il coûte peu à la génération et
  cher à rattraper.
- **GEO de base** : contenu crawlable et réponses directes (voir
  section GEO) ; robots IA de **recherche** autorisés, robots
  d'**entraînement** = décision du client, jamais tranchée en
  silence.
- **Mesure** : aucune par défaut tant qu'aucun compte n'est fourni ;
  l'emplacement et le consentement sont préparés, les identifiants
  arrivent par l'environnement (`.env`, clés vides dans
  `.env.dist`), jamais en dur dans le code.
- **Publicité** : aucune par défaut ; si le projet vend ou capte des
  leads, poser la question Meta / TikTok / Google à
  l'initialisation plutôt que la découvrir après le lancement.
- **Consentement** : dès qu'un pixel ou un outil de mesure est
  retenu pour un public UE, bandeau de consentement avant tout
  dépôt (voir section Mesure et publicité).

Niveaux possibles, à enregistrer dans le profil : `aucun` (outil
interne, pages non publiques — décision tracée, `noindex` global),
`base` (défaut ci-dessus), `poussé` (contenu éditorial régulier,
GEO travaillé, Search Console suivie, données structurées par type
de page), `e-commerce` (socle + Product/Offer, catalogue publicitaire,
événements d'achat — voir la convention e-commerce).

## SEO technique

- **Title et description uniques par page**, écrits pour l'humain
  d'abord : title court avec le sujet de la page puis le nom du site,
  description qui résume la page et donne envie de cliquer. Jamais le
  même title partout, jamais de bourrage de mots-clés, jamais de
  title généré mécaniquement sans relecture sur les pages clés.
- **URL canonique** (`<link rel="canonical">`) sur chaque page
  publique, absolue, une seule par page ; les variantes (paramètres
  de tri, de tracking, pagination) canonicalisent vers la version de
  référence ou sont exclues de l'index selon le cas, décision tracée.
- **Meta robots** par page quand il faut : `noindex` pour
  l'administration, les comptes, la recherche interne, les pages de
  confirmation et tout ce qui n'a rien à faire dans un index ;
  `nofollow` seulement en connaissance de cause. Le `noindex` d'une
  page ne se met jamais dans `robots.txt` (un robot bloqué ne lit pas
  la page et ne voit pas le `noindex`).
- **Attribut `lang`** correct sur `<html>`, par langue servie.
- **URLs propres** : lisibles, en minuscules, mots séparés par des
  tirets, sans identifiant technique quand un slug stable existe,
  sans extension inutile. Une URL publiée ne change pas sans
  redirection.
- **Redirections 301** pour toute URL déplacée ou renommée, en un
  seul saut (pas de chaînes), testées ; 302 seulement pour du
  temporaire assumé.
- **Page 404 utile** : vrai statut 404 (pas de soft-404 en 200),
  message clair, recherche et liens vers les sections principales,
  dans le layout du site.
- **`robots.txt`** généré ou maintenu à la racine : zones interdites
  (admin, comptes, paniers, API), lien vers le sitemap, règles par
  robot IA selon la décision GEO. En environnement de
  préproduction : tout bloquer, et le vérifier avant ouverture.
- **`sitemap.xml` généré**, jamais maintenu à la main : pages
  publiques indexables uniquement, URL absolues, `lastmod` réel
  quand il est connu. Catalogue (produits, articles) : génération
  depuis la base, sitemap d'images si le catalogue le justifie,
  index de sitemaps quand le volume l'exige. Le mécanisme de
  génération est documenté par starter.
- **Contenu dans le HTML** : le contenu principal, les titres et les
  liens sont présents dans le HTML servi (rendu serveur ou
  prérendu). Une SPA seule sans prérendu est un écart à justifier dès
  qu'il y a un enjeu SEO/GEO ; le choix rendu serveur / prérendu /
  SPA se fait à l'initialisation, pas après.
- **Structure de titres** : un seul `h1` par page, hiérarchie
  `h2`/`h3` logique, textes de liens descriptifs (pas de « cliquez
  ici »), `alt` descriptif sur les images porteuses de sens, vide
  sur les décoratives.
- **Core Web Vitals** : LCP, INP et CLS surveillés sur les gabarits
  principaux ; pas de décalage de mise en page (dimensions
  réservées), pas de script bloquant le premier rendu sans raison.
- **Images optimisées et dimensionnées** : format moderne quand la
  stack le permet, tailles adaptées à l'affichage (`srcset`/`sizes`
  ou équivalent), `width`/`height` déclarés, chargement paresseux
  (`loading="lazy"`) hors premier écran, image principale prioritaire
  et jamais en lazy.
- **Cache et compression** : en-têtes de cache sur les assets
  versionnés, compression (gzip/brotli) sur le texte, CDN si le
  projet le justifie — décision tracée, pas un réflexe.
- **Mobile first** : le rendu mobile est la référence (indexation
  mobile), navigation mobile selon la convention d'organisation des
  vues, zones tactiles suffisantes, aucun contenu réservé au desktop.
- **HTTPS partout**, redirection http → https, aucun contenu mixte,
  HSTS en production quand le domaine est stable.
- **Multilingue** : `hreflang` réciproques entre versions de langue
  (plus `x-default`, obligatoire en FR/EN), une URL par langue, canonical
  dans la même langue ; jamais de redirection automatique par IP qui
  empêcherait un robot de voir les autres langues.
- **Fil d'Ariane** visible sur les pages profondes, doublé du
  JSON-LD BreadcrumbList correspondant.

## Partage social

- **OpenGraph complet** sur chaque page publique : `og:title`,
  `og:description`, `og:type` (`website`, `article`, `product`…),
  `og:url` canonique, `og:image` absolue, `og:locale`, `og:site_name`.
- **Image de partage 1200 × 630**, lisible en vignette, sans texte
  minuscule : une **image par défaut** du site, et une **image par
  page ou par produit** quand le contenu s'y prête (produit, article,
  événement). L'image par défaut existe dès la génération, même
  provisoire signalée comme telle ; un partage sans image est un
  défaut, pas un état normal.
- **Twitter Card** `summary_large_image` : `twitter:title`,
  `twitter:description`, `twitter:image` (repli sur les valeurs
  OpenGraph quand la stack le fait proprement, sinon explicites).
- **Favicon** complet (plusieurs tailles, dont apple-touch-icon) et
  **manifest PWA** (`manifest.webmanifest` : nom, icônes, couleurs)
  dès qu'il y a une interface web, même sans ambition PWA complète.
- Le composant `head` paramétré par page porte tout ce qui précède :
  aucune page ne réécrit ses meta à la main dans un coin.

## Données structurées JSON-LD

- Format **JSON-LD** uniquement, généré depuis les mêmes données que
  la page (jamais un bloc copié-collé qui diverge), valide et testé
  avant livraison.
- **Socle** : `Organization` (ou `LocalBusiness` si activité locale :
  adresse, téléphone, horaires réels) avec `sameAs` vers les profils
  officiels, `WebSite` (+ `SearchAction` si recherche interne
  publique), `BreadcrumbList` aligné sur le fil d'Ariane visible.
- **Selon le projet** : `Product` + `Offer` (prix, devise,
  disponibilité réels), `Article` (auteur, dates de publication et de
  mise à jour), `FAQPage` (questions réellement affichées), `HowTo`,
  `Event`, `Recipe`, `JobPosting`, `Review` / `AggregateRating`.
- **Jamais mensonger** : avis, notes, prix, stocks, dates et
  disponibilités structurés sont ceux réellement affichés et vrais.
  Pas d'avis inventés, pas de note sans avis réels derrière, pas de
  FAQ cachée. Un rich snippet obtenu par des données fausses est une
  faute, pas une optimisation.

## GEO — visibilité dans les réponses IA

Le GEO ne remplace pas le SEO : un contenu indexé, crawlable et bien
structuré sert les deux. Règles :

- **Indexé et crawlable d'abord** : les pages importantes sont dans
  le HTML servi, accessibles sans JavaScript obligatoire, sans mur
  de connexion, avec des URLs stables — ce qui vaut pour les moteurs
  de recherche vaut pour les moteurs de réponse.
- **Robots IA, choix explicite par robot** dans `robots.txt`, en
  distinguant **recherche/réponse** (par exemple OAI-SearchBot,
  PerplexityBot, et les robots de recherche équivalents des autres
  moteurs IA) et **entraînement** (par exemple GPTBot, CCBot,
  Google-Extended et équivalents). Autoriser la recherche sans
  autoriser l'entraînement est un choix légitime et fréquent ; dans
  tous les cas c'est une **décision du client**, posée à
  l'initialisation, tracée dans le profil, jamais un défaut
  silencieux de l'agent. Vérifier les noms de robots en vigueur au
  moment du projet : ils évoluent.
- **Réponse directe en tête** : chaque page qui répond à une
  question commence par la réponse courte, puis développe. Les
  moteurs de réponse citent ce qui est clair et extractible.
- **Titres en questions** quand le contenu s'y prête, alignés sur les
  questions réelles des utilisateurs, sans forcer les pages qui n'y
  répondent pas.
- **Listes et tableaux** pour les comparaisons, étapes, prix,
  caractéristiques : structures extractibles plutôt que prose dense.
- **Sources et chiffres cités** : toute affirmation chiffrée ou
  factuelle importante cite sa source et sa date ; pas de chiffre
  sans provenance.
- **Entité claire** : `Organization` JSON-LD avec `sameAs` (profils
  officiels), nom cohérent partout (site, réseaux, fiche locale),
  page « à propos » qui dit qui est derrière le site.
- **Auteur et dates** sur les contenus éditoriaux : auteur nommé
  quand c'est pertinent, dates de publication et de mise à jour
  affichées et structurées.
- **`llms.txt` optionnel** : un fichier à la racine décrivant le site
  et ses pages clés peut être ajouté si le client le souhaite, sans
  aucune promesse d'effet — ce n'est pas un standard établi, le dire
  tel quel.

## Mesure et publicité

- **Consentement UE avant tout pixel** : aucun outil de mesure ou de
  publicité non essentiel ne se charge ni ne dépose de cookie avant
  le choix de l'utilisateur. Bandeau clair, **refus aussi simple que
  l'acceptation**, choix **mémorisé**, retrait possible ensuite
  (lien permanent vers les préférences). Pas de case pré-cochée, pas
  de dark pattern.
- **Consent Mode v2** quand les outils Google sont utilisés : signaux
  de consentement transmis, mesure dégradée assumée sans
  consentement plutôt que contournement.
- **GA4** si mesure retenue : identifiant par l'environnement,
  événements nommés proprement, pas de données personnelles dans les
  paramètres d'événements ni dans les URL mesurées.
- **Search Console** (et équivalent Bing si pertinent) : propriété
  vérifiée dès la mise en production, sitemap déclaré, erreurs
  d'indexation suivies ; c'est un geste de lancement, pas une option
  « plus tard ».
- **Google Ads** si publicité Google : conversions définies sur les
  mêmes événements que la mesure, consentement respecté.
- **GTM ou direct** : choix tracé à l'initialisation. GTM si
  plusieurs outils et un marketing autonome ; direct si un seul
  outil et sobriété. Dans les deux cas, le consentement pilote le
  chargement, pas l'inverse.
- **Meta Pixel + Conversions API** si publicité Meta : pixel côté
  navigateur **et** envoi serveur, **déduplication par `event_id`**
  partagé entre les deux envois du même événement, domaine vérifié
  dans le gestionnaire, événements agrégés configurés si la
  plateforme l'exige.
- **TikTok Pixel + Events API** si publicité TikTok : même principe,
  pixel + serveur, **déduplication** par identifiant d'événement
  partagé.
- **Événements standards** nommés selon la plateforme, émis aux bons
  moments : `ViewContent`, `AddToCart`, `InitiateCheckout`,
  `Purchase` (avec **valeur et devise**, identifiant de commande),
  `Lead`, `CompleteRegistration`. Un événement émis deux fois ou sans
  valeur sur un achat est un bug de mesure, traité comme tel.
- **UTM** : convention de nommage écrite dans la doc du projet
  (`utm_source`, `utm_medium`, `utm_campaign` en minuscules, valeurs
  fermées), appliquée à toute campagne ; les paramètres UTM ne
  créent pas de pages indexables dupliquées (canonical).
- **Catalogue publicitaire** si e-commerce : flux produits pour Meta,
  TikTok et Google Merchant, généré depuis le catalogue réel (prix,
  disponibilité à jour), domaine vérifié, voir la convention
  e-commerce.
- **Identifiants hachés** (e-mail, téléphone) transmis aux
  plateformes **seulement s'ils sont fournis par l'utilisateur et
  consentis**, hachés selon le format exigé par la plateforme, jamais
  en clair, jamais collectés « au cas où ».
- **Aucun identifiant ni clé en dur** : identifiants de mesure dans
  la configuration par environnement, clés d'API serveur (Conversions
  API, Events API) dans `.env`, jamais commitées, clés vides dans
  `.env.dist`.

## Local et confiance

- **Google Business Profile** si activité locale : fiche créée ou
  revendiquée, catégories, horaires et photos à jour ; c'est un geste
  client guidé, pas quelque chose que l'agent invente.
- **Coordonnées cohérentes** partout : nom, adresse, téléphone
  identiques sur le site, la fiche locale, les annuaires et le
  JSON-LD LocalBusiness.
- **Page contact** réelle et joignable, **mentions légales**,
  **politique de confidentialité** décrivant mesure, pixels et
  consentement tels qu'implémentés (pas un texte générique qui
  contredit le site), CGV si vente.
- **Avis réels uniquement**, affichés avec leur source, jamais
  achetés ni inventés ; les réponses aux avis relèvent du client.

## Mise en œuvre

- **Composant `head` réutilisable par stack** : meta, OpenGraph,
  Twitter Card et JSON-LD paramétrés par page (title, description,
  canonical, image, type, données structurées), valeurs par défaut
  du site en un seul endroit. Gabarit hors framework :
  `templates/code/frontend/layouts/head.html` ; déclinaison par
  starter dans chaque README web (mécanisme natif de la stack :
  bloc de gabarit, composant, API metadata…).
- **Sitemap et robots documentés par starter** : génération depuis
  les routes et le catalogue, commande ou route selon la stack,
  jamais un fichier statique qui vieillit en silence.
- **Questions d'initialisation** : niveau SEO/GEO, robots IA
  (recherche vs entraînement), publicité Meta/TikTok/Google, mesure
  GA4, consentement — partout où la liste des questions vit
  (`BOOTSTRAP.md`, agent project-init, skill framing-interview,
  gabarits Copilot). Brief complet : enchaîner sans reposer.
- **Vérification** : l'agent de vérification de checklist contrôle
  avant livraison title/description uniques, image de partage,
  JSON-LD valide, sitemap, consentement avant pixel.

## Critères de validation

- Chaque page publique : title et description uniques, canonical,
  OpenGraph/Twitter complets avec image 1200 × 630, `lang` correct.
- `robots.txt` et `sitemap.xml` généré présents, cohérents, sitemap
  déclaré en Search Console à la mise en production.
- JSON-LD valide, fidèle au contenu affiché, aucun avis/prix inventé.
- Décision robots IA (recherche vs entraînement) tracée dans le
  profil du projet.
- Aucun pixel ni outil de mesure chargé avant consentement quand le
  public est européen ; refus mémorisé et aussi simple que
  l'acceptation.
- Événements publicitaires dédupliqués (`event_id`), `Purchase`
  avec valeur et devise, aucun identifiant en dur ni clé commitée.

## Défauts tranchés

Robots d'entraînement IA **refusés par défaut** si le client n'a pas décidé (réversible) ; robots de recherche autorisés. Emplacements mesure/publicité préparés sans compte et sans code mort : consentement + variables d'environnement, activation aux identifiants du client.
