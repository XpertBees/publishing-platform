# The Daily Pulse

A news & publishing platform: public website + admin dashboard.

- **Web** — Next.js 15 (`apps/web`) → http://localhost:3000
- **API** — Express + Sequelize + MySQL (`apps/api`) → http://localhost:4000
- **Shared** — types & validation used by both (`packages/shared`)

## Requirements

- Node.js 20+
- MySQL 8 running locally
- Redis (optional — only needed for background RSS jobs)

## Start in 3 steps

```bash
# 1. Install
npm install

# 2. Setup (creates .env, database, tables and demo data)
npm run setup
```

The first time, `npm run setup` creates a `.env` file and stops.
Open `.env`, set your MySQL `DB_USER` and `DB_PASSWORD`, then run
`npm run setup` again.

```bash
# 3. Run
npm run dev
```

| What      | URL                                   |
| --------- | ------------------------------------- |
| Website   | http://localhost:3000                 |
| Admin     | http://localhost:3000/admin           |
| API       | http://localhost:4000/api/v1/health   |
| API docs  | http://localhost:4000/api-docs        |

## Logins (demo data)

| Role        | Email                      | Password      |
| ----------- | -------------------------- | ------------- |
| Super admin | `admin@dailypulse.local`   | `Admin@12345` |
| Admin       | `priya@dailypulse.local`   | `Staff@12345` |
| Editor      | `rohan@dailypulse.local`   | `Staff@12345` |
| Author      | `meera@dailypulse.local`   | `Staff@12345` |

All other staff accounts (`ananya`, `kabir`, `arjun`, `sara`, `vikram`,
`neha`, `dev`, `isha` @dailypulse.local) use `Staff@12345`.

## Demo data

`npm run setup` seeds:

- 86 articles across Lifestyle, Personal Finance, Technology, Breaking News
  (published, scheduled, in review and drafts), with images and tags
- 12 staff users/authors with different roles
- 8 digital products and 180 orders
- 13 affiliate links, 6 banners, 6 redirects, 4 RSS sources
- ~280 comments, 320 newsletter subscribers
- ~12,000 analytics events over the last 30 days

The seed is safe to re-run; it won't duplicate anything.

## Commands

| Command              | What it does                                |
| -------------------- | ------------------------------------------- |
| `npm run setup`      | Create .env + DB, migrate, seed             |
| `npm run dev`        | Start API + web together                    |
| `npm run seed`       | Add demo data (skips what already exists)   |
| `npm run seed:fresh` | **Delete all data** and reseed from scratch |
| `npm run db:migrate` | Run database migrations                     |
| `npm run build`      | Production build                            |
| `npm start`          | Run the production build                    |
| `npm test`           | Run tests                                   |

## Troubleshooting

- **"Cannot connect to MySQL"** — Is MySQL running? Check `DB_*` in `.env`.
- **Port 3000/4000 already in use** — stop the other app, or change `PORT`
  (API) in `.env`.
- **Redis errors in the log** — harmless; only RSS auto-import stops. Set
  `DISABLE_WORKERS=true` in `.env` to silence them.
- **Want to see SQL queries?** — set `DB_LOGGING=true` in `.env`.
