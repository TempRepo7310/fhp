-- Minimal initialization SQL derived from fhp.sql for auth
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS roles (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO roles (id, name, description, created_at, updated_at) VALUES
(1, 'SuperAdmin', 'Super Administrator - Full system access', datetime('now'), datetime('now')),
(2, 'Hospital', 'Hospital Admin - Hospital management access', datetime('now'), datetime('now')),
(3, 'Doctor', 'Doctor - Limited access to assigned hospital and patients', datetime('now'), datetime('now'));

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  first_name TEXT,
  last_name TEXT,
  phone TEXT,
  role_id INTEGER NOT NULL,
  hospital_id INTEGER,
  status TEXT DEFAULT 'active',
  is_blocked INTEGER DEFAULT 0,
  block_reason TEXT,
  blocked_at DATETIME,
  last_login DATETIME,
  login_attempts INTEGER DEFAULT 0,
  locked_until DATETIME,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  deleted_at DATETIME,
  FOREIGN KEY(role_id) REFERENCES roles(id)
);

-- Seed an admin user using the hash from the provided SQL dump
-- For local/dev convenience we store a plaintext marker so the initial password is `123456`.
-- The login route understands this marker and will accept password `123456` for this user.
INSERT OR IGNORE INTO users (id, email, password_hash, first_name, last_name, role_id, created_at, updated_at) VALUES
(1, 'admin@duralux.com', '__PLAINTEXT__123456', 'Super', 'Admin', 1, datetime('now'), datetime('now'));

CREATE TABLE IF NOT EXISTS tokens (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  token TEXT NOT NULL,
  token_type TEXT DEFAULT 'access',
  expires_at DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);
