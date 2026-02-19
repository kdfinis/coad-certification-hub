# Webhook-based on-demand revalidation (Registry experts)

When expert data lives in **Supabase** and you cache expert profiles or the registry list on the server, this endpoint lets Supabase notify your app on insert/update/delete so you can invalidate that cache immediately.

## Stack note

This project uses **Vite + React + Express** (not Next.js). Revalidation is implemented as:

- **Express** `POST /api/revalidate` — receives the webhook, validates secret, parses payload, and invalidates in-memory registry cache.
- **Registry cache** — `server/lib/registry-cache.ts` tracks invalidated expert slugs, list, and **tags**. When you add a cached `GET /api/registry/experts/:slug` or list (or any shared expert data), use slug/list or tag helpers before serving from cache.

## 1. Environment

Add to `.env` (and your deployment env):

```bash
# Generate with: openssl rand -hex 32
REVALIDATE_SECRET=your_strong_secret_here
```

## 2. Supabase Database Webhook

1. Supabase Dashboard → **Database** → **Webhooks** (or **Database Webhooks**).
2. **Create webhook**:
   - **Name**: `experts-on-change-revalidate`
   - **Table**: `experts`
   - **Events**: `INSERT`, `UPDATE`, `DELETE`
   - **Type**: HTTP Request
   - **Method**: `POST`
   - **URL**: `https://your-api-domain.com/api/revalidate?secret=YOUR_REVALIDATE_SECRET`
     - Or send the secret in a header: `X-Revalidate-Secret: YOUR_REVALIDATE_SECRET` (no secret in URL).

Supabase sends a JSON body like:

```json
{
  "type": "INSERT",
  "table": "experts",
  "record": { "slug": "alice-smith", ... },
  "old_record": null
}
```

For `UPDATE`, if the slug changes, the handler invalidates both the old and new slugs.

## 3. Tag-based vs path/slug invalidation

- **Tag-based** (recommended for shared data): One webhook call invalidates **all** cached data that used a given tag. Use when the same expert data appears on many routes (e.g. `/registry`, `/registry/experts/[slug]`, homepage teasers, search).
  - **Broad tag** `'experts'` — invalidated on every expert change. Any fetch tagged `'experts'` (list page, featured experts, search) should refetch when `isTagInvalidated('experts')`.
  - **Per-slug tag** `expert-${slug}` — invalidated only when that expert changes. Use for profile or single-expert caches.
- **Slug/list** (path-style): More precise if you only have a few endpoints. Use `isExpertInvalidated(slug)` and `isExpertsListInvalidated()` for APIs that cache by slug or the full list.

The webhook handler invalidates **both**: it always calls `invalidateTag('experts')` and for each affected slug calls `invalidateTag(\`expert-${slug}\`)`, plus `invalidateExpert(slug)` and `invalidateExpertsList()`. Response includes `tags` and `paths` for debugging.

## 4. Using the cache in your API

When you add a server route that caches expert data (e.g. Supabase-backed), use either slug/list or tag checks.

**Slug/list (path-style):**

```ts
import { isExpertInvalidated, clearExpertInvalidation } from '../lib/registry-cache';

// GET /api/registry/experts/:slug — check slug invalidation, skip cache if true, then clearExpertInvalidation(slug) after refetch.
// List: isExpertsListInvalidated() and clearListInvalidation().
```

**Tag-based (shared data across pages):**

```ts
import { isTagInvalidated, clearTagInvalidation } from '../lib/registry-cache';

// Any route that caches expert data: tag the cache key (e.g. 'experts' or `expert-${slug}`).
// Before serving from cache: if (isTagInvalidated('experts')) skip cache and refetch; then clearTagInvalidation('experts').
// For a single expert: isTagInvalidated(`expert-${slug}`) and clearTagInvalidation(`expert-${slug}`).
```

You can combine: e.g. cache keyed by slug but also check `isTagInvalidated('experts')` so any expert change invalidates that entry.

## 5. Security and ops

- **Secret**: Never commit `REVALIDATE_SECRET`; use env only. Prefer header `X-Revalidate-Secret` so the secret is not in logs or referrers.
- **Rate limiting**: This route uses the app’s general rate limit (not the stricter API limiter). Add stricter or IP allowlisting if needed.
- **Monitoring**: Log 200 responses and payload in production; alert on 401/500.

## 6. Testing

- From Supabase: use the webhook “Test” button, or insert/update/delete a row in `experts`.
- Manually: `curl -X POST 'http://localhost:3001/api/revalidate?secret=YOUR_SECRET' -H 'Content-Type: application/json' -d '{"type":"UPDATE","table":"experts","record":{"slug":"test"},"old_record":null}'`

You should get `{ "revalidated": true, "slugs": ["test"], "tags": ["experts", "expert-test"], "paths": ["/registry/experts/test", "/registry"], ... }`.
