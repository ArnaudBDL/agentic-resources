# Snippet — Entité User imposée

Dès qu'un projet a des comptes, l'entité User suit la règle
commune, quelle que soit la stack :

- login = adresse e-mail unique (contrainte d'unicité en base) ;
- mot de passe haché par l'algorithme de la stack, jamais en clair ;
- champ mémo anti-phishing : texte libre connu du seul
  utilisateur, renseigné dans son espace profil, retranscrit
  dans les e-mails de l'application à l'emplacement configuré
  (début ou fin), barre d'alerte tant qu'il est vide,
  inscription légère qui ne le bloque pas ;
- genre optionnel selon l'application : femme, homme,
  non-binaire, autre, je préfère ne pas répondre ;
- jamais le mémo ni le mot de passe dans un journal ou un export.
