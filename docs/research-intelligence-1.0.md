# RAHRN Integrated Research Intelligence Center 1.0

Standalone bilingual dashboard integrated into the existing academic catalogue. Entry points:
`/academic/intelligence` (English) and `/id/academic/intelligence` (Indonesian). The existing academic dashboard links to it.

## Scope
- Academic identity directory, publication search, DOI links, per-source citation evidence, co-author and topic summaries.
- Direct Crossref literature lookup and citation counts (limited to the existing catalogue); optional best-effort keyless OpenAlex DOI matching. If a provider limits access, the UI reports the limitation and retains last successful evidence.
- Studio directory, local reading list, research agenda, watchlist, manual evidence record and JSON/CSV export.
- The public read-only catalogue API reuses existing source modules. A dated static copy is available if the API is unavailable.
- No paid API, new subscription, production credential, new database or scheduled job. Existing automations are unchanged. Provider links do not imply authentication or successful synchronization. Crossref counts and catalogue-derived h-index are not SINTA, Scholar, Scopus or WoS scores.
- Workspace state is local to the browser/profile; it is not a shared database. Export before clearing storage. Avoid sensitive notes on shared computers.

## Test
`node --check public/research-intelligence/app.js`

Run the browser-independent mocked smoke suite: `node tests/research-intelligence-smoke.cjs` (12 checks).

Run the browser suite with Playwright and its installed Chromium (or set CHROMIUM_PATH to an installed compatible binary):
`node tests/research-intelligence-e2e.mjs`

The test serves local files and simulates external provider responses. The production Next.js build and deployment should be independently checked before promotion. External services may impose rate limits, CORS restrictions, authentication, or change access conditions.
