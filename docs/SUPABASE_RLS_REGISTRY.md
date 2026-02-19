# Supabase RLS for the Trusted AI Experts Registry

This doc covers **Row Level Security (RLS)** when you back the Registry’s public expert list with a **Supabase** `experts` table (e.g. for `/registry`, `/registry/experts/[slug]`, and the [webhook revalidation](WEBHOOK_REVALIDATE.md) flow).

---

## When this applies

- You have (or plan) a Supabase table **`experts`** with at least: `id`, `slug`, `status`, and other profile fields.
- The **anon** and **authenticated** roles use the Supabase client (browser/mobile) to **read** expert data; **writes** (insert/update/delete) are done only by your backend (e.g. Express with service role, or Supabase Dashboard/migrations).
- You want: **public read** for verified experts only, **no public write**.

---

## Core concepts (recap)

- **RLS must be enabled per table**; otherwise the table is fully readable/writable via the API.
- **Policies** act as automatic filters: `USING` for which rows are visible/editable/deletable; `WITH CHECK` for inserts/updates.
- Multiple policies for the same operation combine with **OR** (any matching policy allows access).
- **`service_role`** bypasses RLS — use it only server-side (e.g. webhook handler, admin API); never expose it to the client.
- **SQL Editor** in the dashboard also bypasses RLS; test with the real client (anon/authenticated) or API.

---

## Suggested policy set for `experts`

Goal: **anyone can read rows where `status = 'verified'`**; only the backend (service_role) can insert/update/delete.

### 1. Enable RLS

```sql
ALTER TABLE public.experts ENABLE ROW LEVEL SECURITY;
```

### 2. Public read (verified experts only)

Allow **anon** and **authenticated** to **SELECT** only verified experts:

```sql
CREATE POLICY "Public read verified experts"
ON public.experts
FOR SELECT
TO anon, authenticated
USING (status = 'verified');
```

(If your column is named differently, e.g. `verification_status`, adjust the condition.)

### 3. No direct write from anon/authenticated

Do **not** create any `INSERT`, `UPDATE`, or `DELETE` policies for `anon` or `authenticated` on `public.experts`. Then:

- Client-side Supabase (anon key) can only **read** verified rows.
- All **writes** go through your backend using the **service_role** key (or a Security Definer function), so RLS does not apply there.

Optional explicit “deny” is unnecessary: with RLS enabled and no write policies for anon/authenticated, they cannot insert/update/delete.

### 4. Optional: drafts visible only to admins

If you add a **draft** status and want only admins to see drafts, use a role or custom claim (e.g. `auth.jwt() ->> 'role' = 'admin'`) in an extra policy:

```sql
-- Example: authenticated users with admin role can see all rows
CREATE POLICY "Admins read all experts"
ON public.experts
FOR SELECT
TO authenticated
USING (
  (auth.jwt() ->> 'role') = 'admin'
);
```

Combine with the “Public read verified experts” policy so anon still sees only verified rows; admins see verified + drafts.

---

## Indexes

Index columns used in policies to avoid full table scans:

```sql
CREATE INDEX IF NOT EXISTS idx_experts_status ON public.experts (status);
CREATE INDEX IF NOT EXISTS idx_experts_slug ON public.experts (slug);
```

---

## Webhook revalidation

Your [revalidation webhook](WEBHOOK_REVALIDATE.md) is called by Supabase (Database Webhooks) and targets your **Express** server. The table changes (insert/update/delete) that trigger the webhook are done by whatever process writes to `experts` (e.g. another backend using the **service_role** key, or migrations). RLS does not block that. The webhook only invalidates your app’s cache; it does not need to access Supabase directly.

---

## Quick checks

- **RLS enabled:**  
  `SELECT relrowsecurity FROM pg_class WHERE relname = 'experts';` → `true`
- **Test as anon:** In your app or Supabase “API” tab, use the anon key and run a SELECT; you should see only verified experts and no ability to insert/update/delete.
- **Service role:** Use only in server-side code; never in the browser.

---

## References

- [Supabase RLS docs](https://supabase.com/docs/guides/auth/row-level-security) (official, updated regularly)
- Your own RLS notes: enable on all exposed tables, use `auth.uid()`/`auth.jwt()` where needed, always add `WITH CHECK` on UPDATE to prevent ownership changes, and profile slow queries when using RLS.

If you later add multi-tenant or user-owned tables (e.g. applications, profiles), use the **user-owned** or **team/multi-tenant** policy patterns (e.g. `auth.uid() = user_id` or org membership checks) on those tables; keep `experts` as “public read verified, write server-side only” as above.
