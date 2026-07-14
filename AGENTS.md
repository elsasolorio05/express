# AGENTS.md

## Cursor Cloud specific instructions

This repository is the **Express.js** web framework library itself (`package.json` → `"name": "express"`), not an application. It is a single npm package (no monorepo, no lockfile — `.npmrc` sets `package-lock=false`). No database or external service is required.

### Environment
- Requires Node.js `>= 18` (`engines` in `package.json`). Dependencies are installed with `npm install` (handled by the startup update script).
- `.npmrc` sets `ignore-scripts=true`, so dependency lifecycle scripts do not run on install; this is expected and fine for this pure-JS library.

### Lint / test / build / run
Standard commands are defined in `package.json` `scripts`:
- Lint: `npm run lint` (ESLint).
- Test: `npm test` (Mocha + Supertest; ~1260 tests). Tests spin up ephemeral in-process HTTP servers via Supertest — no ports or services to start manually.
- Coverage: `npm run test-cov` (HTML report via nyc).
- There is **no build step** — the library is plain CommonJS consumed directly from `lib/`.

### Running / manual verification
- The `examples/` directory contains standalone demo apps run directly against the local source, e.g. `node examples/hello-world` (listens on port `3000`). Use these to manually verify the framework end-to-end (e.g. `curl http://localhost:3000/`).
- Only `examples/session/redis.js` needs an external Redis instance; all other examples have no external dependencies.
