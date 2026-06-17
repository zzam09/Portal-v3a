/**
 * knexfile.js — Migration-only config (Supabase PostgreSQL)
 *
 * This file is used exclusively for running migrations against Supabase.
 * It is NOT used for runtime queries — the local SQLite instance (knex.js)
 * handles those.
 *
 * Usage:
 *   npx knex migrate:latest  --knexfile server/db/knexfile.js
 *   npx knex migrate:rollback --knexfile server/db/knexfile.js
 *   npx knex migrate:status   --knexfile server/db/knexfile.js
 *   npx knex migrate:make 006_table_name --knexfile server/db/knexfile.js
 *
 * Requires:
 *   DATABASE_URL  — Supabase connection string
 *   e.g. postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres
 */

import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

if (!process.env.SUPABASE_DB_URL) {
  throw new Error(
    'SUPABASE_DB_URL is required to run migrations.\n' +
    'Set it to your Supabase connection string:\n' +
    '  postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres'
  );
}

/** @type {import('knex').Knex.Config} */
const config = {
  client: 'pg',
  connection: {
    connectionString: process.env.SUPABASE_DB_URL,
    ssl: { rejectUnauthorized: false },
  },
  pool: {
    min: 1,
    max: 3,
  },
  migrations: {
    directory: path.resolve(__dirname, 'migrations'),
    tableName: 'knex_migrations',
  },
};

export default config;
