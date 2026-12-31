---
name: security
description: Socle sécurité imposé — en-têtes HTTP, e-mails authentifiés SPF/DKIM/DMARC, security.txt et procédure d'incident ; renvois vers les sources uniques sessions, uploads, sauvegardes et CI.
status: draft
maturity: experimental
---

# Convention — Sécurité (socle imposé)

S'applique dès qu'il y a un service web ou des e-mails sortants.
Les points ci-dessous sont **imposés, pas des questions
d'initialisation** ; seule exception tracée au profil. Chaque
sujet a **une seule source** : cette convention pour les
en-têtes, l'authentification des e-mails et l'incident ;
`conventions/identity/authentication.md` pour les sessions,
l'alerte de connexion, le mot de passe compromis, les passkeys
et les tests d'autorisation ; `conventions/general/backend-services.md`
pour les uploads isolés et les sauvegardes chiffrées ;
`conventions/devops/github-actions.md` pour la CI sécurité.

## 1. En-têtes de sécurité HTTP imposés

Posés par l'application ou le reverse-proxy, sur **toutes** les
réponses web (pages, API, erreurs), vérifiés par un test ou un
contrôle de déploiement, jamais laissés au hasard du framework :

- **CSP** (`Content-Security-Policy`) : restrictive par défaut
  (`default-src 'self'`), élargie source par source et justifiée ;
  pas de `'unsafe-inline'`/`'unsafe-eval'` sans écart tracé ;
  commencer en `Content-Security-Policy-Report-Only` si le
  durcissement doit être observé avant blocage.
- **HSTS** (`Strict-Transport-Security`) en production HTTPS :
  `max-age` long (au moins un an), `includeSubDomains` si tous
  les sous-domaines sont en HTTPS ; `preload` seulement après
  vérification complète (réversible difficilement).
- **Anti-iframe** : `frame-ancestors 'none'` dans la CSP (ou
  `'self'` si l'intégration en iframe même origine est requise),
  doublé de `X-Frame-Options: DENY`/`SAMEORIGIN` pour les
  navigateurs anciens.
- **Referrer policy** : `Referrer-Policy: strict-origin-when-cross-origin`
  au minimum, `no-referrer` pour les pages sensibles (compte,
  réinitialisation) — jamais d'URL contenant un jeton envoyée en
  referer à un tiers.
- Compléments du socle : `X-Content-Type-Options: nosniff`,
  cookies de session selon `authentication.md` §9, aucune
  bannière de version superflue (`Server`, `X-Powered-By`
  retirés ou génériques).

Exemple générique (à adapter, jamais recopié tel quel) :

```
Content-Security-Policy: default-src 'self'; frame-ancestors 'none'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
```

Sans objet : CLI, bibliothèque, statique sans serveur (les
en-têtes relèvent alors de l'hébergeur, à documenter).

## 2. E-mails authentifiés : SPF, DKIM, DMARC

Dès qu'un projet envoie des e-mails (vérification, alerte de
connexion, factures…) depuis un domaine propre, la checklist de
déploiement exige, **avant** la mise en production :

- **SPF** : enregistrement DNS listant uniquement les émetteurs
  légitimes du domaine, terminé par `-all` (ou `~all` pendant la
  transition, tracé).
- **DKIM** : signature de tous les e-mails sortants, clé publiée
  en DNS, sélecteur versionné pour permettre la rotation.
- **DMARC** : politique publiée (`p=none` en observation avec
  rapports, puis `p=quarantine`/`p=reject` une fois les flux
  légitimes alignés), adresse de rapports surveillée.
- Alignement : domaine d'envoi, `From:` et liens des e-mails
  cohérents ; sous-domaine dédié aux envois applicatifs si le
  domaine principal sert aussi à la messagerie humaine.
- Vérification à la livraison : envoi de test contrôlé
  (authentification SPF/DKIM/DMARC en « pass »), résultat noté
  dans la documentation de déploiement du projet ; revérifié à
  chaque changement d'émetteur ou de domaine.

C'est aussi ce qui rend crédible le mémo anti-phishing
(`conventions/identity/anti-phishing-memo.md`) : l'utilisateur
peut distinguer le vrai émetteur.

## 3. security.txt et procédure d'incident

- **`/.well-known/security.txt`** dès qu'un service est public :
  contact de sécurité joignable (adresse dédiée, pas une boîte
  personnelle), date d'expiration renouvelée, langues acceptées,
  lien éventuel vers la politique de divulgation. Aucune donnée
  sensible dedans.
- **Procédure d'incident courte**, documentée dans le projet
  (qui, quoi, dans quel ordre), relue à chaque changement
  d'équipe ou d'hébergement :
  1. **Qui prévenir** : responsable du projet, hébergeur,
     et si des données personnelles sont touchées, les
     obligations légales applicables (délais de notification
     compris) — la liste de contacts vit hors du seul serveur
     compromis.
  2. **Quoi couper d'abord** : révoquer sessions et jetons,
     tourner les secrets exposés (clés API, SMTP, base),
     isoler le service ou passer en maintenance si l'attaque
     continue — avant de « nettoyer » en effaçant les preuves.
  3. **Ordre** : contenir, préserver les journaux, identifier
     l'étendue (comptes, données, période), corriger la cause,
     restaurer depuis une sauvegarde saine si besoin
     (`backend-services.md` §4), prévenir les utilisateurs
     concernés avec des consignes concrètes (changement de mot
     de passe, vigilance), puis retour d'expérience écrit et
     correctifs suivis comme des tâches.
- La procédure tient en une page : si elle demande de réfléchir
  sous pression, elle est trop longue.

## Clause sans objet

Service web public ou e-mails sortants uniquement ; sans objet
CLI, bibliothèque, prototype jamais exposé. Dès qu'un projet
devient public, le socle s'applique en entier, sans question.
