# Trusted AI Experts Registry – Business Model & Product

**Status:** Live on coad.ai  
**Route:** `/guild` (first item in main nav)  
**Last updated:** 2026

---

## Overview

COAD has two core pillars:

1. **Training & certification** – We train people: certification tracks (ADC, ACOS), competency modules, EU AI Act–aligned education, and blockchain-verified credentials.
2. **Trusted AI Experts Registry** – We verify and list vetted AI professionals: human-audited verification, shareable badge, and a public **AI Press Directory** so media, companies, and regulators can find responsible AI experts.

Training prepares people; the Registry signals who has been audited for both technical skill and responsible practice. Both matter for the platform.

---

## What the Registry Is

- **Name:** coad.ai **Trusted AI Experts Registry**
- **Positioning:** Human-audited verification for responsible AI professionals. Safety-first, EU-aligned. Not a pay-to-flex credential: real gatekeeping.
- **Value for members:** Verifiable “Trusted AI Expert” badge (Credly-style), public listing in the AI Press Directory, community access, media visibility, annual re-verification.
- **Value for the ecosystem:** Journalists and companies get a searchable list of vetted experts; regulators get clarity on “who is serious” about responsible AI.

---

## User Flows

1. **Apply** – Applicant submits portfolio, GitHub, LinkedIn, bio, 2–3 project links, and agrees to ethics principles.
2. **Audit** – COAD team reviews work, runs a short safety/ethics quiz, and a 15-minute video call.
3. **Decision** – Approve, request changes, or decline (with feedback).
4. **Approved** – Badge issued, profile added to the public **AI Press Directory**.
5. **Ongoing** – Annual light re-verification keeps the badge and listing active.

---

## Where It Lives in the Codebase

- **Frontend:** `src/pages/Guild.tsx` (landing), `GuildApply.tsx`, `GuildDashboard.tsx`, `GuildDirectory.tsx`, `GuildMember.tsx`, `GuildAdmin.tsx`
- **Components:** `src/components/guild/` (application form, admin list)
- **Logic & data:** `src/lib/guild/` (types, schema, mock-data)
- **Database schema (for future backend):** [GUILD_DATABASE_SCHEMA.md](./GUILD_DATABASE_SCHEMA.md)

Currently the app uses in-memory mock data (`src/lib/guild/mock-data.ts`). For production, wire to Prisma/API using the schema in `GUILD_DATABASE_SCHEMA.md`.

---

## Messaging to Keep Consistent

- We **train** people (tracks, modules, certifications).
- We **verify** and **list** them in the **Trusted AI Experts Registry** (badge + AI Press Directory).
- The Registry is a **professional registry**, not an official government or standards body; we are transparent and EU-aligned.

Use “Trusted AI Experts Registry” (or “the Registry”) in product copy and docs; use “Trusted AI Expert” for the badge and listed individuals.
