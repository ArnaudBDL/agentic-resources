---
name: ecommerce-marketing-and-channels
description: Marketing et canaux e-commerce (envoi intégré, WhatsApp API Meta directe, éditeur d'e-mails visuel avec mémo verrouillé, cartes cadeaux, canaux Facebook/Instagram/Google/Amazon, avis natifs ou tiers, mesure du socle)
status: draft
maturity: experimental
---

# E-commerce — marketing, e-mails et canaux de vente

Ressource dédiée e-commerce, séparée des ressources génériques
préexistantes (SEO/GEO, expérience front, services back) : elle
les référence, elle ne s'y fusionne pas. Base qui fait foi :
`conventions/general/ecommerce.md`. Opérations d'administration
(segments, remises, automatisations, abandons, rapports) :
`conventions/ecommerce/admin-operations.md`. Modèle
d'extensions et catalogue des familles :
`conventions/ecommerce/extensions-model.md`.

## Envoi marketing intégré au socle

- Campagnes **e-mail** depuis l'admin : envoi à tous les abonnés
  ou à un **segment dynamique**, planification, e-mail de test,
  personnalisation limitée aux données consenties.
- **Scénarios** (automatisations marketing) : bienvenue
  newsletter, abandon de navigation/panier/checkout — construits
  sur le moteur d'automatisations du socle, garde-fous hors
  moteur.
- Consentement géré dans le socle : inscription (footer, modale
  configurable, checkout), **désinscription en un clic**,
  suppression des adresses en échec définitif et des plaintes,
  préférences par canal dans le compte client. Aucun envoi
  marketing sans consentement, aucun marketing déguisé en
  transactionnel.
- Chaque e-mail, marketing compris, porte le **mémo
  anti-phishing** du destinataire quand il a un compte
  (garde-fou). Expéditeur authentifié (SPF/DKIM/DMARC selon la
  convention sécurité référencée), envoi par le SMTP configuré
  ou par une extension prestataire nommée, au choix de la
  boutique.

## Campagnes WhatsApp — API Meta directe

- Canal WhatsApp via l'**API officielle Meta directe**
  (WhatsApp Business Platform / Cloud API), sans prestataire
  intermédiaire imposé : numéro professionnel de la boutique,
  modèles de messages approuvés par Meta, fenêtre de conversation
  de 24 h respectée, opt-in explicite du client recueilli et
  tracé avant tout message marketing, désinscription simple.
- C'est une **extension nommée** (tiers nommé = extension
  distincte, voir le modèle d'extensions) : activable en admin,
  clés et identifiants dans `.env`, coûts de conversation Meta
  relevés datés au cadrage et suivis en admin, jamais présentés
  comme gratuits.
- Usages : campagnes vers un segment ayant consenti, relances
  d'abandon consenties, notifications de commande si le client
  les a choisies. Le contenu suit les mêmes règles que l'e-mail
  (pas de prix décidé par le message, lien vers la boutique,
  identité claire de l'expéditeur).
- **Messenger n'est pas un canal de la plateforme** : écarté,
  aucune ressource ni extension Messenger n'est définie. Ne pas
  le proposer comme équivalent de WhatsApp.

## Éditeur d'e-mails visuel (WYSIWYG)

- **Éditeur de structure d'e-mail visuel dans l'admin** pour les
  modèles transactionnels et marketing : blocs (en-tête, texte,
  image, bouton, lignes de commande, pied de page), aperçu réel,
  envoi de test, versions par langue activée.
- **Bloc mémo anti-phishing verrouillé** : présent dans chaque
  modèle, **non supprimable, non déplaçable hors des zones
  prévues, contenu non éditable** (il affiche le mémo personnel
  de chaque destinataire). Un modèle sans le bloc ne peut pas
  être enregistré ni envoyé : c'est un garde-fou, pas un réglage.
- Variables disponibles listées et typées (nom, numéro de
  commande, total, lien de suivi…) ; aucune variable ne permet
  d'injecter du code ; rendu texte brut généré en parallèle ;
  historique des versions des modèles, retour arrière possible.

## Cartes cadeaux natives

- Cartes cadeaux du socle, **activables en admin** : vente comme
  produit ou création en admin (geste commercial, remboursement),
  montant libre ou prédéfini selon réglage, code non devinable,
  solde et historique consultables, utilisation partielle et
  cumul avec un autre moyen de paiement, expiration réglable
  dans le respect du droit applicable, devises selon les marchés
  activés.
- Comptabilité : vente tracée comme produit prépayé, utilisation
  rapprochée de la commande (voir
  `conventions/ecommerce/accounting-core.md`) ; remboursement
  d'une commande payée par carte cadeau selon une procédure
  écrite (recrédit de la carte par défaut).

## Canaux de vente externes à intégrer

Canaux retenus, chacun comme **extension distincte** (tiers
nommé), activable en admin, flux générés depuis le catalogue
réel (prix, disponibilité, images, identifiants stables) :

- **Facebook** et **Instagram** (catalogue Meta, boutique
  sociale) ;
- **Google** (flux Merchant, fiches produits gratuites et
  publicitaires) ;
- **Amazon** (vente marketplace : catalogue, commandes importées
  dans l'admin, stocks synchronisés, commissions et règles de la
  place de marché tracées au cadrage).

Règles communes : disponibilité et prix par canal réglables en
admin, erreurs de flux visibles et suivies, commandes d'un canal
traitées dans la même admin avec leur origine, stock décrémenté
une seule fois quelle que soit l'origine. **Pas de caisse de
magasin (POS) dans un premier temps** : aucun canal point de
vente physique n'est défini ; le retrait ou la vente en magasin
ne sont pas promis par les specs.

Articulation SEO/GEO : les flux produits, les données structurées
et la visibilité dans les réponses des IA relèvent de la
convention SEO/GEO référencée, appliquée au niveau e-commerce ;
les extensions canaux consomment le même catalogue réel, elles ne
créent pas un second catalogue divergent.

## Avis clients : natif modéré, tiers possible

- **Module d'avis natif du socle** : avis réels, liés à un achat
  quand c'est possible, **modération obligatoire avant
  publication** (garde-fou, aucune option de publication
  directe), réponses du marchand, note moyenne fidèle aux avis
  affichés, données structurées fidèles.
- L'administrateur peut choisir de passer par une **plateforme
  d'avis tierce**, alors intégrée comme **extension distincte**
  par plateforme nommée : import/affichage des avis, consentement
  et mentions légales du tiers tracés, la modération et
  l'honnêteté des avis restent exigées ; basculer vers un tiers
  ne supprime pas les avis natifs déjà publiés sans décision
  écrite de la boutique.

## Mesure et optimisation dans le socle

- **SEO, GEO et test A/B dans le socle** (test A/B de fiche
  produit réglé en admin, convention e-commerce ; SEO/GEO selon
  leur convention référencée, pas redéfinie ici).
- **Google Analytics dans le socle** : intégration préparée,
  consentement cookies avant toute mesure, événements e-commerce
  dédupliqués ; identifiant de mesure par configuration, jamais
  en dur.
- **Matomo en option, comme extension** : auto-hébergé ou cloud,
  au choix de la boutique — pas dans le socle, car lourd à gérer
  pour la plateforme ; une boutique qui l'active le fait comme
  extension distincte, avec sa propre configuration et son
  consentement aligné.
- **Chatbot IA** : extension marketing distincte (voir catalogue
  des extensions), branché sur le site et le chat, réponses
  fondées sur le catalogue et les pages réelles de la boutique,
  transfert vers un humain toujours possible, aucune promesse de
  prix/stock/délai que la boutique n'a pas validée.

## Critères de validation

- Campagne envoyée à un segment consenti seulement ; e-mail avec
  mémo ; désinscription effective immédiatement.
- WhatsApp : opt-in tracé, modèle approuvé, fenêtre de 24 h
  respectée ; aucun canal Messenger présent dans l'admin.
- Éditeur d'e-mails : impossible d'enregistrer un modèle sans le
  bloc mémo verrouillé ; aperçu et test fidèles à l'envoi.
- Carte cadeau vendue, utilisée partiellement, solde juste,
  désactivable en admin sans perdre les soldes existants.
- Flux Facebook/Instagram/Google/Amazon générés depuis le
  catalogue réel, erreurs visibles ; aucune caisse magasin.
- Avis natifs modérés avant publication ; extension avis tierce
  activable sans perdre l'historique natif.
- Mesure seulement après consentement ; Matomo absent du socle,
  présent seulement si son extension est activée.
