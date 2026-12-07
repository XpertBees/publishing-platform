#!/usr/bin/env node
/**
 * One-command local setup:  npm run setup   (add -- --fresh to wipe & reseed)
 *
 *   1. Create .env from .env.example (random JWT secrets) if missing.
 *   2. Build packages/shared.
 *   3. Create the MySQL database if it does not exist.
 *   4. Run migrations.
 *   5. Seed demo data (idempotent).
 */
import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const FRESH = process.argv.includes("--fresh");

const step = (n, msg) => console.log(`\n\x1b[1m[${n}/5]\x1b[0m ${msg}`);
const ok = (msg) => console.log(`  \x1b[32m✓\x1b[0m ${msg}`);
const fail = (msg) => {
  console.error(`\n  \x1b[31m✗\x1b[0m ${msg}\n`);
  process.exit(1);
};
const run = (cmd, args) => spawnSync(cmd, args, { cwd: root, stdio: "inherit" }).status === 0;

function parseEnv(file) {
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

// 1. .env
step(1, "Environment file");
const envPath = path.join(root, ".env");
if (!fs.existsSync(envPath)) {
  const template = fs.readFileSync(path.join(root, ".env.example"), "utf8");
  fs.writeFileSync(
    envPath,
    template.replace(/__GENERATE__/g, () => randomBytes(24).toString("hex")),
    { mode: 0o600 },
  );
  ok("Created .env — set DB_USER / DB_PASSWORD in it, then run `npm run setup` again.");
  process.exit(0);
}
ok(".env found.");
const env = { ...parseEnv(envPath), ...process.env };

// 2. Shared package
step(2, "Build @daily-pulse/shared");
if (!fs.existsSync(path.join(root, "node_modules")) && !run("npm", ["install"])) {
  fail("npm install failed.");
}
if (!run("npm", ["run", "build", "--workspace=@daily-pulse/shared"])) fail("Shared build failed.");
ok("Built.");

// 3. Database
const dbName = env.DB_NAME || "daily_pulse";
step(3, `Database "${dbName}"`);
const mysql = createRequire(path.join(root, "apps/api/package.json"))("mysql2/promise");
let conn;
try {
  conn = await mysql.createConnection({
    host: env.DB_HOST || "127.0.0.1",
    password: env.DB_PASSWORD,
    port: Number(env.DB_PORT || 3306),
    user: env.DB_USER,
  });
  await conn.query(
    `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  ok("Ready.");
} catch (err) {
  fail(`Cannot connect to MySQL: ${err.message}\n    Is MySQL running? Check DB_* values in .env.`);
} finally {
  await conn?.end();
}

// 4. Migrations
step(4, "Migrations");
if (!run("npm", ["run", "db:migrate", "--workspace=@daily-pulse/api"])) fail("Migrations failed.");
ok("Schema up to date.");

// 5. Seed
step(5, FRESH ? "Seed (fresh — wiping existing data)" : "Seed demo data");
const seedArgs = ["run", "seed", "--workspace=@daily-pulse/api"];
if (FRESH) seedArgs.push("--", "--fresh");
if (!run("npm", seedArgs)) fail("Seeding failed.");

console.log(`
\x1b[32m\x1b[1mSetup complete.\x1b[0m  Now run:  \x1b[1mnpm run dev\x1b[0m

  Website  http://localhost:3000
  Admin    http://localhost:3000/admin   (${env.SEED_ADMIN_EMAIL} / ${env.SEED_ADMIN_PASSWORD})
  API      http://localhost:${env.PORT || 4000}/api/v1/health
`);
