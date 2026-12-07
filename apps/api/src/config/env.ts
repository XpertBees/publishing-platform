import fs from "fs";
import path from "path";
import dotenv from "dotenv";

/**
 * Loads environment variables before anything else reads them.
 *
 * The monorepo keeps a single `.env` at the repository root, but the API
 * runs with `apps/api` (or `apps/api/dist`) as its working directory. We
 * load a local `.env` first (if any) and then walk up from this file to
 * find the root one. dotenv never overrides values already set, so real
 * environment variables (Docker, CI) always win.
 */
dotenv.config({ path: path.resolve(process.cwd(), ".env") });

let dir = __dirname;
for (let i = 0; i < 6; i += 1) {
  const candidate = path.join(dir, ".env");
  if (fs.existsSync(candidate) && fs.existsSync(path.join(dir, "package.json"))) {
    dotenv.config({ path: candidate });
  }
  const parent = path.dirname(dir);
  if (parent === dir) break;
  dir = parent;
}

export {};
