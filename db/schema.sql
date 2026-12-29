-- Esquema de autenticación de KUBREX. Ejecutar una vez: npm run db:setup
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email         text NOT NULL UNIQUE,
  name          text NOT NULL,
  password_hash text NOT NULL,
  role          text NOT NULL CHECK (role IN ('admin', 'equipo')),
  active        boolean NOT NULL DEFAULT true,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS invitations (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash  text NOT NULL UNIQUE,
  email       text NOT NULL,
  name        text NOT NULL,
  role        text NOT NULL CHECK (role IN ('admin', 'equipo')),
  invited_by  uuid REFERENCES users(id) ON DELETE SET NULL,
  expires_at  timestamptz NOT NULL,
  used_at     timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS invitations_email_idx ON invitations (email);

-- CRM: cada registro es un documento JSON dentro de una colección (obras, tareas, etc.).
CREATE TABLE IF NOT EXISTS crm_docs (
  collection  text NOT NULL,
  id          text NOT NULL,
  data        jsonb NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (collection, id)
);

-- CRM: fotos y comprobantes.
CREATE TABLE IF NOT EXISTS crm_files (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id    uuid REFERENCES users(id) ON DELETE SET NULL,
  content_type text NOT NULL,
  bytes       bytea NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Las bases creadas con la versión anterior usaban el rol 'profesor'.
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check;
ALTER TABLE invitations DROP CONSTRAINT IF EXISTS invitations_role_check;
UPDATE users SET role = 'equipo' WHERE role = 'profesor';
UPDATE invitations SET role = 'equipo' WHERE role = 'profesor';
ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('admin', 'equipo'));
ALTER TABLE invitations ADD CONSTRAINT invitations_role_check CHECK (role IN ('admin', 'equipo'));
