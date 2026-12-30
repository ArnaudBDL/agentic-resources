---
name: graphic-reference-fidelity
description: Maquette ou référence graphique fournie = contrainte vérifiable renforcée : structure, mise en page, composants repris ; écart documenté et justifié, jamais ressemblance de loin.
status: draft
maturity: experimental
---

# Convention — Fidélité à la référence graphique

Une maquette ou référence graphique fournie (HTML, image, Figma…)
est une **contrainte vérifiable renforcée**, pas une inspiration.

## Règles

1. **Reprise** : structure des pages, mise en page (grilles,
   espacements, hiérarchie), composants (header, footer, cartes,
   formulaires…), couleurs, typographie et états sont repris de la
   référence. Une « ressemblance de loin » est un défaut bloquant.
2. **Inventaire avant développement** : relever les écrans, les
   composants et les jetons (couleurs, typo, espacements) de la
   référence ; les jetons alimentent `tokens/` SCSS.
3. **Écart documenté et justifié** : tout écart (contrainte
   technique, accessibilité, responsive non prévu, contenu réel
   différent) est listé avec sa raison, dans le compte rendu et
   `.ai/`. Écart non documenté = bloquant à la vérification.
4. **Vérification** : comparaison écran par écran référence /
   rendu (desktop et mobile) avant livraison ; le vérificateur
   rapporte les écarts restants, il ne les passe pas sous silence.
5. La référence ne dispense d'aucune autre convention : vues
   découpées, multilingue, SCSS en partials, aucune bannière
   ajoutée par-dessus la maquette.
