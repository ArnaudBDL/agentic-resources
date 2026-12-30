-- Migration générique du module compte utilisateur.
-- Adapter les types au moteur choisi à l'interview
-- (PostgreSQL / MySQL-MariaDB / SQLite) sans renommer les colonnes.
-- Exemples d'adaptation : SERIAL -> BIGINT AUTO_INCREMENT ou
-- INTEGER PRIMARY KEY ; TIMESTAMP -> DATETIME selon le moteur.

CREATE TABLE users (
    id               SERIAL PRIMARY KEY,
    -- Login : adresse e-mail unique, stockée normalisée en minuscules.
    email            VARCHAR(254) NOT NULL UNIQUE,
    -- Hash password_hash(), jamais le mot de passe en clair.
    password_hash    VARCHAR(255) NOT NULL,
    -- Mémo anti-phishing : terme connu du seul utilisateur,
    -- retranscrit dans les e-mails. NULL tant que non renseigné.
    anti_phishing_memo VARCHAR(120) NULL,
    -- Genre optionnel : femme / homme / non-binaire / autre /
    -- je-prefere-ne-pas-repondre. NULL si non renseigné ou désactivé.
    gender           VARCHAR(40) NULL,
    display_name     VARCHAR(120) NULL,
    created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE password_reset_tokens (
    id          SERIAL PRIMARY KEY,
    user_id     INTEGER NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    -- Seul le hash du jeton est stocké, jamais le jeton envoyé.
    token_hash  VARCHAR(64) NOT NULL UNIQUE,
    expires_at  TIMESTAMP NOT NULL,
    used_at     TIMESTAMP NULL,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_password_reset_tokens_user
    ON password_reset_tokens (user_id);
