# Report: Registry revalidation and Supabase RLS

**Date:** February 2026  
**Scope:** Webhook-based on-demand revalidation (Express), tag-based invalidation, and Supabase RLS guidance for the Trusted AI Experts Registry.

---

## 1. Webhook-based on-demand revalidation (Express)

**Context:** The app is **Vite + React + Express** (not Next.js). The revalidation pattern was implemented on the Express backend so that when expert data changes in Supabase, cache can be invalidated immediately without cron or manual rebuilds.

### Implemented

| Item | Location | Description |
|------|----------|-------------|
| Revalidation API | `server/routes/revalidate.ts` | `POST /api/revalidate` — validates `REVALIDATE_SECRET` (query or `X-Revalidate-Secret` header), parses Supabase webhook body (`type`, `table`, `record`, `old_record`), only acts when `table === 'experts'`. Invalidates by slug and by tags (see below). Returns JSON with `revalidated`, `slugs`, `tags`, `paths`, `timestamp`. |
| Registry cache (slug/list + tags) | `server/lib/registry-cache.ts` | In-memory invalidation: slug/list helpers (`invalidateExpert`, `invalidateExpertsList`, `isExpertInvalidated`, `isExpertsListInvalidated`, clear helpers) and **tag-based** helpers (`invalidateTag`, `isTagInvalidated`, `clearTagInvalidation`). `clearAllInvalidations()` clears slugs, list, and tags. |
| Route registration | `server/index.ts` | Mounted at `/api/revalidate` without the stricter API rate limiter so Supabase webhooks are not blocked. |
| Documentation | `docs/WEBHOOK_REVALIDATE.md` | Env (`REVALIDATE_SECRET`), Supabase webhook setup (table `experts`, INSERT/UPDATE/DELETE), tag vs path/slug usage, how to use the cache in API routes, security, testing (including sample `curl`). |

### Webhook behaviour

- **INSERT/UPDATE:** Uses `record.slug`; on UPDATE, if slug changed, also invalidates `old_record.slug`.
- **DELETE:** Uses `old_record.slug`.
- **Payload:** Supports both top-level body and `body.payload` (Supabase wrapper).
- **Invalidation:** For each affected slug: `invalidateExpert(slug)`, `invalidateTag(\`expert-${slug}\`)`; always `invalidateExpertsList()` and `invalidateTag('experts')`.

---

## 2. Tag-based revalidation

**Context:** Tag-based invalidation lets one webhook call invalidate **all** cached data that shares a tag (e.g. list page, profile pages, teasers), which scales better than path-only invalidation.

### Implemented

| Item | Location | Description |
|------|----------|-------------|
| Tag API | `server/lib/registry-cache.ts` | `invalidateTag(tag)`, `isTagInvalidated(tag)`, `clearTagInvalidation(tag)`. Tag set is cleared by `clearAllInvalidations()`. |
| Webhook handler | `server/routes/revalidate.ts` | On every experts webhook: `invalidateTag('experts')` and, per affected slug, `invalidateTag(\`expert-${slug}\`)`. Response includes `tags` and `paths` arrays for debugging. |
| Documentation | `docs/WEBHOOK_REVALIDATE.md` | New section on when to use tag-based vs path/slug; how to use `isTagInvalidated('experts')` / `expert-${slug}` and `clearTagInvalidation` in cached API routes. |

### Tag conventions

- **`'experts'`** — Broad tag; invalidated on any expert change. Use for list, featured experts, search, etc.
- **`expert-${slug}`** — Per-expert tag; invalidated only when that expert changes. Use for profile or single-expert caches.

---

## 3. Supabase RLS for the registry

**Context:** RLS is the primary way to secure Supabase table access. Documentation was added so that when the `experts` table is in Supabase, policies can be applied consistently.

### Implemented

| Item | Location | Description |
|------|----------|-------------|
| RLS guide | `docs/SUPABASE_RLS_REGISTRY.md` | Project-specific RLS doc: when it applies (Supabase `experts` table, public read / server-only write), core concepts, suggested policies (enable RLS; public SELECT only for `status = 'verified'`; no write policies for anon/authenticated; optional admin-only read for drafts), indexes on `status` and `slug`, note that webhook revalidation is triggered by backend writes (service_role), quick checks and references. |

No code or migrations were added; the doc is ready-to-use SQL and guidance for when Supabase is introduced.

---

## 4. Summary table

| Deliverable | Type | Status |
|-------------|------|--------|
| `POST /api/revalidate` webhook endpoint | Code | Done |
| Registry cache (slug + list + tags) | Code | Done |
| Tag-based invalidation in webhook | Code | Done |
| `docs/WEBHOOK_REVALIDATE.md` | Doc | Done |
| `docs/SUPABASE_RLS_REGISTRY.md` | Doc | Done |
| This report | Doc | Done |

---

## 5. What you still need to do

1. **Environment:** Set `REVALIDATE_SECRET` (e.g. `openssl rand -hex 32`) in your server env (local and production).
2. **Supabase webhook:** In Supabase Dashboard → Database → Webhooks, create a webhook for table `experts`, events INSERT/UPDATE/DELETE, URL `https://<your-api-host>/api/revalidate` with secret in query or `X-Revalidate-Secret` header.
3. **When you add Supabase experts:** Create the `experts` table, apply RLS and policies from `docs/SUPABASE_RLS_REGISTRY.md`, and in any cached GET (e.g. `/api/registry/experts/:slug` or list) use the registry cache helpers (`isTagInvalidated` / `isExpertInvalidated`, then `clearTagInvalidation` / `clearExpertInvalidation` after refetch).

No changes to the frontend or existing Prisma schema were required; revalidation and RLS are backend/Supabase concerns.
