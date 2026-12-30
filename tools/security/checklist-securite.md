# Checklist sécurité d'un projet créé

> Draft. Compléter selon le référentiel retenu (ASVS/NIST si pertinent).

- [ ] Secrets hors dépôt ; scan avant commit actif
- [ ] Dépendances : versions épinglées, alertes de vulnérabilités suivies
- [ ] Authentification : login e-mail unique, mémo anti-phishing, hachage recommandé
- [ ] Entrées validées, sorties échappées, erreurs sans détail sensible
- [ ] Droits au plus juste (base, fichiers, services, outils d'agents)
- [ ] Sauvegardes et restauration testées
- [ ] Feu vert humain avant déploiement et publication
