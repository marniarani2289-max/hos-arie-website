# RAHRN Autonomous Research Intelligence Center 2.0
Extends (does not replace) Intelligence Center 1.0. Routes:
- Indonesian: /id/academic/intelligence/autonomous
- English: /academic/intelligence/autonomous

## Operation
Two initial programmes: Vicarious Liability and Malay Ethical Constitutionalism. Users can edit the programme search query, period and title-match test phrases; up to five programmes. Click Run scan to collect up to 20 Crossref metadata records per programme. Requests are sequential and spaced 1.2 seconds apart; a 401/403/429 stops the cycle. DOI deduplication, first baseline, change tracking across comparable queries, timestamp/failure display and retention of last successful samples are implemented. A change in query or start year invalidates old comparisons. New-to-sample is not date of publication or comprehensive database growth.

Gap analysis is literal normalized phrase matching in **titles only**, not a systematic literature review. Candidate authors are based on matching DOI evidence; ORCID is checksum-validated and unverified names are not merged across unrelated affiliations. Observed journals are not accreditation, Scopus inclusion, APC or publication recommendations. Grant directory points to official portals; individual calls, deadlines and eligibility remain user-entered/verified. No private notes are sent to Crossref; no auto-submission/contact.

Version 1.0 continues to handle academic identities, indexing evidence, citation and visibility. A deliberate Save-to-1.0 button saves a DOI into the existing browser-local reading list; neither page changes external researcher accounts. Workspace is browser-local. JSON and Markdown export are available. No paid API, new database or new hosting plan.

Opt-in local automation checks whether any programme is due at page open, visibility change, and hourly while open; no more than one automatic attempt per programme in seven days. It does NOT run while the browser is closed. Separate ChatGPT weekly intelligence reports are delivered in the conversation, not automatically written into local browser storage. Existing citation/visibility and support-ticket automations are unchanged.

## Tests
Run:
- node --check public/research-intelligence/autonomous-engine.js
- node --check public/research-intelligence/autonomous.js
- node tests/research-autonomous-smoke.cjs
- node tests/research-intelligence-smoke.cjs

Smoke tests mock Crossref and DOM to check logic/rendering; they do not prove live external access, actual desktop/mobile rendering, or external synchronization. Vercel preview build and routes should be checked separately.
