---
name: user-entity-symfony-node
description: Déclinaison concrète de l'entité User transverse en Symfony (Doctrine) et en Node (Mongoose ou SQL/ORM) — login e-mail unique, genre optionnel nullable, mémo anti-phishing chiffré, inscription légère, reset password.
status: draft
maturity: experimental
---

# Convention — Entité User : déclinaison Symfony et Node

## Périmètre et renvois

Ce document ne définit pas les règles : il les **met en œuvre**
dans deux stacks. Les règles font foi dans les conventions
existantes, à lire d'abord :

- Modèle logique (champs, statut, horodatages, genre) :
  `conventions/identity/user.md`.
- Login = adresse e-mail unique quelle que soit la stack,
  normalisation, unicité en base, récupération sans
  énumération, mots de passe, sessions et jetons :
  `conventions/identity/authentication.md` (transpositions
  brèves par stack en §13, détaillées ici).
- Mémo anti-phishing (champ User renseigné au profil, barre
  d'alerte tant que vide, retranscrit dans tous les e-mails,
  emplacement début/fin configurable par projet, mention
  explicite si vide, jamais un authentifiant) :
  `conventions/identity/anti-phishing-memo.md`.

Rappels qui structurent la mise en œuvre ci-dessous :

- **Inscription légère** par défaut : e-mail + mot de passe.
  **Profil riche** ensuite : noms, genre, mémo et autres champs
  seulement si l'application en a besoin, renseignés dans
  l'espace profil une fois identifié.
- **Genre optionnel et nullable selon l'application**, liste
  de référence `female` / `male` / `non_binary` / `other` /
  `prefer_not_to_say` (femme / homme / non-binaire / autre /
  je préfère ne pas répondre). `null` = pas de réponse,
  distinct de `prefer_not_to_say`. Aucun modèle réduit à
  quelques lettres, aucune valeur par défaut inventée.
- **Mémo chiffré au repos, pas haché** : il doit être relu en
  clair pour être retranscrit dans les e-mails. Jamais en
  clair dans les logs, jamais exposé par une API publique.
- **Reset password** : jeton à usage unique, expirant, haché
  en base, réponse sans énumération.
- Les **versions** (framework, ORM, bibliothèques) sont
  choisies à l'interview de cadrage du projet : cette
  convention n'en fige aucune. Adapter la syntaxe des
  squelettes à la version retenue, sans changer les règles.
- Aucun secret, aucune clé, aucun mot de passe d'exemple dans
  le code ou la documentation : les clés vivent hors du dépôt
  (variables d'environnement, gestionnaire de secrets).

## 1. Tableau de correspondance champ → Symfony / Node

| Champ (modèle logique) | Symfony (Doctrine) | Node (Mongoose) | Node (SQL / ORM générique) |
|---|---|---|---|
| `id` | `#[ORM\Id]`, type `uuid` (ou identifiant technique du projet) | `_id` (ObjectId ou UUID selon projet) | clé primaire `id`, UUID de préférence |
| `email` (login) | colonne `unique: true`, valeur normalisée, `getUserIdentifier()` | `unique: true`, `index: true`, valeur normalisée avant écriture | colonne `UNIQUE` (index unique), valeur normalisée |
| mot de passe | colonne `password` (haché par le hasher Symfony), `PasswordAuthenticatedUserInterface` | `passwordHash`, haché Argon2id, `select: false` | colonne `password_hash`, haché Argon2id, jamais sélectionnée par défaut |
| `anti_phishing_memo` | colonne nullable, type Doctrine custom chiffré ou chiffrement applicatif | `antiPhishingMemoEncrypted`, nullable, `select: false`, texte chiffré uniquement | colonne `anti_phishing_memo_encrypted` nullable, texte chiffré uniquement |
| `gender` | enum PHP backed string `Gender`, colonne `nullable: true` | `enum` de chaînes + `null`, `default: null` | colonne nullable + contrainte `CHECK` sur la liste de référence |
| `gender_description` | colonne texte nullable (si précision libre proposée) | chaîne nullable, longueur bornée | colonne texte nullable, longueur bornée |
| `first_name` / `last_name` | colonnes nullable (profil riche) | chaînes nullable (profil riche) | colonnes nullable (profil riche) |
| `status` | enum backed string (`pending`/`active`/`locked`/`disabled`) | `enum` de chaînes, défaut selon inscription | colonne + contrainte `CHECK`, défaut selon inscription |
| rôles | colonne `json` `roles`, `getRoles()` garantit le rôle de base | tableau de chaînes validé côté serveur | table de liaison ou colonne selon projet, validée côté serveur |
| `created_at` / `updated_at` | `datetime_immutable`, UTC, callbacks ou listener | `timestamps: true` | colonnes horodatées UTC, maintenues par l'ORM ou la base |
| `email_verified_at` | `datetime_immutable` nullable | `Date` nullable | colonne horodatée nullable |
| jeton de reset | table dédiée (ou bundle maintenu équivalent), jeton haché | collection dédiée, jeton haché | table dédiée, jeton haché |

Règles de lecture du tableau :

- Le champ mémo stocke **toujours du texte chiffré** : le nom
  de la colonne ou du champ doit le dire quand le chiffrement
  est applicatif (`..._encrypted`), pour qu'aucun développeur
  n'y écrive du clair par inadvertance.
- Le jeton de reset n'est **pas un champ de `User`** : table ou
  collection dédiée (utilisateur, hachage du jeton, expiration,
  date d'utilisation), pour gérer usage unique et invalidation
  proprement.
- Les relations métier référencent `id`, jamais l'e-mail.

## 2. Mise en œuvre commune aux deux stacks

- **Normalisation centralisée** : une seule fonction ou un seul
  service de normalisation de l'e-mail (règle définie dans
  `authentication.md` §4), appelé à l'inscription, à la
  connexion, au changement d'e-mail et au reset. Ni le
  formulaire seul, ni le front ne portent la règle.
- **Unicité en base fait foi** : contrainte ou index unique sur
  l'e-mail normalisé. La validation applicative est un confort ;
  l'erreur de violation d'unicité (y compris en cas de course
  entre deux inscriptions simultanées) est traduite en réponse
  générique, sans énumération des comptes existants.
- **Séparation inscription / profil** : l'inscription ne
  demande que e-mail + mot de passe (plus les champs que
  l'application justifie). Genre, noms et mémo se renseignent
  au profil. Le mémo vide déclenche la barre d'alerte dans
  l'espace profil, sans bloquer l'usage.
- **E-mails par un point unique** : tout envoi passe par un
  service d'envoi central qui injecte le mémo (ou la mention
  explicite s'il est vide) à l'emplacement configuré par le
  projet (début ou fin, constant ensuite), en HTML échappé et
  en texte brut. Aucun envoi direct qui contournerait ce
  service : un seul e-mail légitime sans mémo détruit le
  réflexe. Voir `anti-phishing-memo.md` pour la formulation.
- **Modification du mémo** : uniquement depuis le compte
  authentifié, avec ré-authentification (step-up) ; la
  confirmation part avec le nouveau terme, sans révéler
  l'ancien.
- **Jamais de mass assignment** sur `roles`, `status`, `email`
  ou le hachage du mot de passe depuis les formulaires ou les
  payloads de profil : listes blanches explicites de champs.

## 3. Symfony

### 3.1 Entité Doctrine et enum Gender

Attributs PHP, enum backed string nullable pour le genre,
`UserInterface` avec `getUserIdentifier()` = e-mail normalisé.
Pas de champ `username`.

```php
enum Gender: string
{
    case Female = 'female';
    case Male = 'male';
    case NonBinary = 'non_binary';
    case Other = 'other';
    case PreferNotToSay = 'prefer_not_to_say';
}

#[ORM\Entity(repositoryClass: UserRepository::class)]
#[ORM\Table(name: 'users')]
class User implements UserInterface, PasswordAuthenticatedUserInterface
{
    #[ORM\Id]
    #[ORM\Column(type: 'uuid', unique: true)]
    private ?Uuid $id = null;

    #[ORM\Column(length: 180, unique: true)]
    private ?string $email = null; // toujours la valeur normalisée

    #[ORM\Column]
    private ?string $password = null; // hachage uniquement

    #[ORM\Column(type: 'encrypted_string', nullable: true)]
    private ?string $antiPhishingMemo = null; // null = non renseigné

    #[ORM\Column(enumType: Gender::class, nullable: true)]
    private ?Gender $gender = null; // optionnel selon l'application

    #[ORM\Column(length: 100, nullable: true)]
    private ?string $firstName = null;

    #[ORM\Column(length: 100, nullable: true)]
    private ?string $lastName = null;

    #[ORM\Column(enumType: UserStatus::class)]
    private UserStatus $status = UserStatus::Pending;

    #[ORM\Column(type: 'json')]
    private array $roles = [];

    #[ORM\Column(type: 'datetime_immutable')]
    private \DateTimeImmutable $createdAt;

    #[ORM\Column(type: 'datetime_immutable')]
    private \DateTimeImmutable $updatedAt;

    public function getUserIdentifier(): string
    {
        return (string) $this->email;
    }

    public function getRoles(): array
    {
        return array_unique([...$this->roles, 'ROLE_USER']);
    }

    public function eraseCredentials(): void
    {
        // Effacer tout mot de passe en clair transitoire, s'il existe.
    }
    // getters/setters ; setEmail() normalise via le service dédié
    // ou reçoit une adresse déjà normalisée (une seule voie).
}
```

Points de vigilance :

- `UserStatus` suit le même patron d'enum backed string
  (`pending`, `active`, `locked`, `disabled`).
- Horodatages en UTC, `updatedAt` maintenu par lifecycle
  callbacks ou listener Doctrine, pas à la main dans chaque
  contrôleur.
- La contrainte `UniqueEntity` sur `email`, si utilisée, ne
  doit pas être exposée telle quelle à l'inscription si la
  politique du projet est anti-énumération : message générique
  aligné sur `authentication.md`. La contrainte base
  `unique: true` reste la garantie réelle.
- Le mémo n'apparaît dans aucun groupe de sérialisation API,
  aucun `__toString()`, aucun dump de debug : vérifier les
  groupes du serializer et la configuration des logs.

### 3.2 Mémo chiffré au repos

Deux voies acceptées, une seule par projet, documentée :

1. **Type Doctrine custom** (`encrypted_string` ci-dessus) qui
   chiffre à l'écriture et déchiffre à la lecture : l'entité
   manipule du clair en mémoire, la base ne contient que du
   chiffré. C'est la voie la plus sûre contre les oublis.
2. **Chiffrement applicatif** par un service dédié : la colonne
   s'appelle alors `anti_phishing_memo_encrypted`, l'entité ne
   porte que le texte chiffré, et seul le service d'envoi
   d'e-mails (et l'écran profil) déchiffre.

Dans les deux cas :

- Chiffrement authentifié via une bibliothèque maintenue ou
  les primitives de la plateforme ; vecteur d'initialisation
  aléatoire par valeur ; clé hors du code (variable
  d'environnement ou gestionnaire de secrets), rotation de clé
  prévue et documentée.
- Déchiffrement limité aux contextes nécessaires : injection
  dans les e-mails, affichage/modification au profil
  authentifié. Jamais dans les logs, jamais dans une API
  publique, exclu des exports.
- Barre d'alerte dans l'espace profil tant que le mémo est
  `null` ou vide (composant Twig ou équivalent front),
  formulation sympathique et non bloquante.

### 3.3 Authenticator et provider

- Provider de sécurité sur la propriété `email` ; hasher
  moderne par défaut (`auto`), hacheur effectif vérifié en
  production (voir `authentication.md` §13.1).
- Préférer le mécanisme intégré (`form_login` ou équivalent
  selon le type d'application) ; authenticator custom
  seulement si le projet le justifie. Dans ce cas, squelette :

```php
class AppAuthenticator extends AbstractLoginFormAuthenticator
{
    public function authenticate(Request $request): Passport
    {
        $email = $this->emailNormalizer->normalize(
            (string) $request->request->get('email')
        );

        return new Passport(
            new UserBadge($email),
            new PasswordCredentials((string) $request->request->get('password')),
            [new CsrfTokenBadge('authenticate', $request->request->get('_csrf_token'))],
        );
    }
    // onAuthenticationSuccess() : redirection ou réponse selon le projet
}
```

- Le compte `disabled` (et `locked` selon politique) est refusé
  par le système d'authentification (user checker), pas par un
  contrôle dispersé dans les contrôleurs.
- Rôles `ROLE_*` = rôles techniques ; permissions métier via
  voters (voir `authentication.md` §11).

### 3.4 Formulaires : inscription légère, profil riche

Deux types de formulaire distincts, jamais un seul formulaire
« compte » réutilisé partout :

```php
// RegistrationType : inscription légère
$builder
    ->add('email', EmailType::class)
    ->add('plainPassword', PasswordType::class, ['mapped' => false]);

// ProfileType : profil riche, une fois identifié
$builder
    ->add('firstName', TextType::class, ['required' => false])
    ->add('lastName', TextType::class, ['required' => false])
    ->add('gender', EnumType::class, [
        'class' => Gender::class,
        'required' => false,          // nullable : pas de réponse = null
        'placeholder' => 'Non renseigné',
        'choice_label' => /* libellés femme/homme/non-binaire/autre/
                             je préfère ne pas répondre */,
    ])
    ->add('antiPhishingMemo', TextType::class, ['required' => false]);
```

- Si l'application ne collecte pas le genre, le champ `gender`
  n'apparaît ni dans le formulaire ni, si le projet le décide,
  dans le modèle ; s'il y est, il reste nullable.
- Validation : format e-mail, politique de mot de passe du
  projet (`authentication.md` §7), longueur bornée du mémo,
  genre limité à l'enum. Le mot de passe en clair n'est jamais
  mappé sur l'entité ni journalisé ; hachage via
  `UserPasswordHasherInterface` dans le contrôleur ou un
  service d'inscription.
- Changement d'e-mail et changement de mot de passe : écrans
  séparés du profil, avec ré-authentification et vérification
  de la nouvelle adresse (voir `user.md` §4.2).

### 3.5 Reset password

Un bundle maintenu qui respecte les règles ci-dessous est
acceptable ; sinon, mise en œuvre maison conforme :

- Demande de reset : réponse **identique** que l'e-mail existe
  ou non (message, code HTTP, délai raisonnablement constant),
  limitation de débit par e-mail et par IP.
- Jeton généré par un générateur cryptographiquement sûr,
  **haché en base** (hachage adapté à un jeton à haute
  entropie, comparaison en temps constant), expiration courte
  et configurable, **usage unique** (marqué utilisé ou supprimé
  dès la consommation, y compris en cas d'échec de validation
  du nouveau mot de passe selon politique documentée).
- Un nouveau jeton invalide les précédents du même compte.
- Après reset réussi : invalidation des sessions existantes et
  des cookies « se souvenir de moi », e-mail de confirmation
  (avec mémo, comme tous les e-mails).
- L'e-mail de reset passe par le service d'envoi central :
  mémo à l'emplacement configuré, ou mention explicite s'il
  est vide. Le lien de reset ne contient que le jeton, jamais
  d'identifiant devinable seul.

### 3.6 Tests Symfony

- Unicité : inscription en double (casse et espaces de bord
  différents) rejetée proprement ; violation de contrainte base
  traduite sans énumération.
- Genre : `null` accepté, chaque valeur de l'enum acceptée,
  valeur hors liste rejetée ; inscription sans genre réussie.
- Mémo : valeur en base différente du clair et illisible sans
  la clé ; absent des réponses API et des logs de test ;
  barre d'alerte présente si vide, absente si renseigné.
- E-mails : chaque modèle d'e-mail contient le mémo à
  l'emplacement configuré (début ou fin) ; mention explicite
  quand le mémo est vide ; version texte brut incluse.
- Reset : jeton expiré rejeté, jeton réutilisé rejeté, jeton
  stocké haché, réponse identique pour e-mail inconnu,
  sessions invalidées après reset.
- Connexion : `getUserIdentifier()` = e-mail normalisé, compte
  désactivé refusé.

## 4. Node

### 4.1 Modèle User Mongoose

```js
const GENDERS = ['female', 'male', 'non_binary', 'other', 'prefer_not_to_say'];
const STATUSES = ['pending', 'active', 'locked', 'disabled'];

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,   // index unique : la garantie réelle
      index: true,
      // valeur déjà normalisée par la fonction unique du projet
    },
    passwordHash: { type: String, required: true, select: false },
    antiPhishingMemoEncrypted: {
      type: String,
      default: null,  // null = non renseigné ; texte chiffré uniquement
      select: false,
    },
    gender: {
      type: String,
      enum: [...GENDERS, null], // optionnel, nullable
      default: null,
    },
    genderDescription: { type: String, default: null, maxlength: 200 },
    firstName: { type: String, default: null, maxlength: 100 },
    lastName: { type: String, default: null, maxlength: 100 },
    status: { type: String, enum: STATUSES, default: 'pending' },
    roles: { type: [String], default: [] }, // validés côté serveur
    emailVerifiedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

userSchema.set('toJSON', {
  transform(doc, ret) {
    delete ret.passwordHash;
    delete ret.antiPhishingMemoEncrypted;
    return ret;
  },
});
```

- La normalisation de l'e-mail est appliquée par la fonction
  unique du projet **avant** écriture et avant recherche
  (inscription, login, changement, reset) ; les setters du
  schéma ne remplacent pas cette fonction, pour ne pas diverger
  entre points d'entrée.
- L'erreur de clé dupliquée de l'index unique est un cas normal
  à traduire en réponse générique, sans énumération.
- `select: false` + suppression dans `toJSON` : double filet
  pour que ni le hachage ni le mémo chiffré ne sortent par une
  API. Vérifier aussi les logs (rédaction des champs sensibles).

### 4.2 Variante SQL / ORM générique

Même modèle, traduit en table relationnelle (ORM au choix du
projet, choisi à l'interview) :

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,               -- valeur normalisée
  password_hash TEXT NOT NULL,
  anti_phishing_memo_encrypted TEXT NULL,   -- texte chiffré uniquement
  gender TEXT NULL CHECK (gender IN
    ('female','male','non_binary','other','prefer_not_to_say')),
  gender_description TEXT NULL,
  first_name TEXT NULL,
  last_name TEXT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN
    ('pending','active','locked','disabled')),
  email_verified_at TIMESTAMPTZ NULL,
  created_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL
);
-- Index unique sur email (la contrainte UNIQUE le crée selon le SGBD).
-- Rôles : table de liaison user_roles ou colonne selon le projet.
```

- Si le SGBD ou l'ORM propose un type enum natif, il doit
  contenir exactement la liste de référence et rester nullable.
- Les requêtes de profil ne sélectionnent jamais
  `password_hash` ni `anti_phishing_memo_encrypted` par défaut
  (projection explicite ou scopes de l'ORM).

### 4.3 Mot de passe : Argon2id

- Hachage **Argon2id** (bcrypt en écart tracé seulement), paramètres **configurables** (configuration du
  projet, pas une constante dispersée dans le code), sel généré
  par la bibliothèque. Jamais de mot de passe en clair stocké,
  journalisé ou renvoyé.
- Le hachage n'est **jamais renvoyé par l'API** : `select:
  false` / projection explicite + suppression à la
  sérialisation (voir §4.1).
- Au login réussi, si le coût configuré a augmenté depuis le
  hachage stocké, re-hacher de façon transparente.
- Comparaison via la fonction de vérification de la
  bibliothèque, jamais par égalité de chaînes.
- Politique de mot de passe (longueur, listes de refus) :
  `authentication.md` §7, appliquée par le schéma de validation
  d'entrée.

### 4.4 Mémo chiffré au repos

- Chiffrement authentifié applicatif (primitives natives de la
  plateforme ou bibliothèque maintenue), vecteur
  d'initialisation aléatoire par valeur, clé hors du code
  (variable d'environnement ou gestionnaire de secrets),
  rotation prévue. Le champ stocke le texte chiffré (avec son
  IV), jamais le clair, et n'est pas haché : il doit être relu
  pour les e-mails.
- Déchiffrement limité au service d'envoi d'e-mails et à
  l'écran profil authentifié. Jamais dans les logs (rédaction),
  jamais dans un payload de session ou de jeton : pour la barre
  d'alerte, exposer un booléen `antiPhishingMemoDefined`
  plutôt que la valeur.
- Modification depuis le profil authentifié avec
  ré-authentification (step-up) ; confirmation par e-mail avec
  le nouveau terme, sans révéler l'ancien.

### 4.5 Endpoints register / login / profile / reset

| Endpoint | Auth | Entrée validée | Réponse |
|---|---|---|---|
| `POST /auth/register` | non | e-mail, mot de passe (inscription légère) | générique, sans énumération ; vérification d'e-mail selon projet |
| `POST /auth/login` | non | e-mail, mot de passe | session ou jeton selon projet ; erreur générique |
| `GET /me/profile` | oui | — | profil sans hachage ni mémo chiffré ; booléen `antiPhishingMemoDefined` |
| `PATCH /me/profile` | oui | noms, genre (liste ou `null`), mémo (step-up) | profil mis à jour ; liste blanche de champs |
| `POST /auth/forgot-password` | non | e-mail | **toujours** la même réponse, compte existant ou non |
| `POST /auth/reset-password` | jeton | jeton, nouveau mot de passe | confirmation générique ; sessions invalidées |
| `POST /auth/logout` | oui | — | invalidation de session / refresh token selon projet |

- **Validation d'entrée** par un schéma unique partagé
  (bibliothèque de validation du projet) : format et
  normalisation de l'e-mail, politique de mot de passe, genre
  dans la liste de référence ou `null`, longueur bornée du
  mémo et des noms, champs inconnus rejetés ou ignorés selon
  politique documentée. Le serveur revalide toujours, même si
  le front valide déjà.
- **JWT ou session selon le projet** : arbitrage et règles
  (durées, cookies `HttpOnly`, refresh, révocation) dans
  `authentication.md` §9. Ne jamais mettre le mémo, le hachage
  ou le genre dans le payload d'un jeton.
- Limitation de débit sur register, login et forgot-password ;
  messages d'erreur génériques qui ne réintroduisent pas
  l'énumération.
- Compte `disabled`/`locked` refusé au login et sur les routes
  authentifiées selon politique.

### 4.6 Reset password

- Table ou collection dédiée : utilisateur, **hachage du
  jeton**, expiration, date d'utilisation. Le jeton en clair
  ne vit que dans l'e-mail envoyé.
- Jeton aléatoire cryptographiquement sûr, expiration courte
  et configurable, **usage unique**, nouveau jeton = anciens
  invalidés.
- `POST /auth/forgot-password` répond à l'identique que
  l'e-mail existe ou non ; l'envoi effectif n'a lieu que si le
  compte existe, via le service d'envoi central (mémo à
  l'emplacement configuré, mention explicite si vide).
- Après reset : invalidation des sessions et des refresh
  tokens existants, e-mail de confirmation avec mémo.

### 4.7 Tests Node

- Unicité : doublon (casse/espaces différents) rejeté par
  l'index ou la contrainte, réponse générique ; course entre
  deux inscriptions simultanées couverte.
- Genre : `null` accepté, chaque valeur de la liste acceptée,
  valeur hors liste rejetée par la validation **et** par le
  modèle/contrainte.
- Mot de passe : stocké haché Argon2id au coût configuré, absent
  de toutes les réponses API testées, re-hachage si le coût
  augmente.
- Mémo : valeur stockée différente du clair, déchiffrement
  correct pour l'e-mail, absent des logs et des payloads,
  booléen d'alerte correct selon renseigné ou non.
- E-mails : mémo présent à l'emplacement configuré dans tous
  les modèles, mention explicite si vide, texte brut inclus.
- Reset : expiré rejeté, réutilisé rejeté, stocké haché,
  réponse identique pour e-mail inconnu, sessions/refresh
  invalidés.
- Validation : payloads avec champs interdits (`roles`,
  `status`, `passwordHash`) sans effet sur le profil.

## 5. Checklist avant livraison (les deux stacks)

- [ ] Login = e-mail unique normalisé, contrainte ou index
      unique en base, aucun champ `username`.
- [ ] Inscription légère (e-mail + mot de passe) séparée du
      profil riche (noms, genre, mémo).
- [ ] Genre optionnel nullable, liste de référence exacte,
      `null` distinct de `prefer_not_to_say`, aucune valeur
      par défaut inventée ; champ absent si l'application ne
      le collecte pas.
- [ ] Mémo chiffré au repos (pas haché), jamais en clair dans
      logs/API/exports, barre d'alerte tant que vide,
      modification au profil avec step-up.
- [ ] Tous les e-mails passent par le service central : mémo
      à l'emplacement configuré par projet (début ou fin),
      mention explicite si vide, HTML échappé + texte brut.
- [ ] Reset : jeton à usage unique, expirant, haché en base,
      réponse sans énumération, sessions invalidées.
- [ ] Mot de passe haché (hasher Symfony / Argon2id Node aux paramètres
      configurable), jamais renvoyé ni journalisé.
- [ ] Aucun secret ni mot de passe d'exemple dans le code, les
      tests ou la documentation ; clés hors du dépôt.
- [ ] Versions choisies à l'interview et notées dans le projet,
      pas figées par cette convention.
- [ ] Tests des sections 3.6 / 4.7 verts.

## 6. Évolution

Cette déclinaison suit les conventions qu'elle met en œuvre :
toute évolution des règles se fait d'abord dans `user.md`,
`authentication.md` ou `anti-phishing-memo.md`, puis est
transposée ici. Les projets existants ne sont pas modifiés
automatiquement ; une migration est prévue si un champ change
de forme (par exemple ajout du genre à un modèle qui ne le
collectait pas).
