/**
 * In-memory cache invalidation for registry/expert data.
 * Used by the Supabase webhook handler so that when experts change (insert/update/delete),
 * any server-side cached expert or list response can be considered stale.
 *
 * Supports two styles:
 * - Slug/list: invalidateExpert(slug), invalidateExpertsList() — for path- or resource-specific APIs.
 * - Tags: invalidateTag(tag) — for shared data used across many routes (e.g. tag 'experts' for any
 *   page that shows expert data; tag `expert-${slug}` for a single expert). When you add cached
 *   fetches, tag them (e.g. 'experts', 'expert-alice-smith') and check isTagInvalidated(tag)
 *   before serving from cache.
 */

const invalidatedExpertSlugs = new Set<string>();
const invalidatedTags = new Set<string>();
let listInvalidatedAt: number | null = null;

// --- Slug/list invalidation (path-style) ---

export function invalidateExpert(slug: string): void {
  invalidatedExpertSlugs.add(slug);
}

export function invalidateExpertsList(): void {
  listInvalidatedAt = Date.now();
}

export function isExpertInvalidated(slug: string): boolean {
  return invalidatedExpertSlugs.has(slug);
}

export function isExpertsListInvalidated(): boolean {
  return listInvalidatedAt !== null;
}

/** Call after refetching expert(s) or list to clear invalidation state. */
export function clearExpertInvalidation(slug: string): void {
  invalidatedExpertSlugs.delete(slug);
}

export function clearListInvalidation(): void {
  listInvalidatedAt = null;
}

// --- Tag-based invalidation (shared data across pages) ---

export function invalidateTag(tag: string): void {
  invalidatedTags.add(tag);
}

export function isTagInvalidated(tag: string): boolean {
  return invalidatedTags.has(tag);
}

export function clearTagInvalidation(tag: string): void {
  invalidatedTags.delete(tag);
}

// --- Global clear ---

export function clearAllInvalidations(): void {
  invalidatedExpertSlugs.clear();
  invalidatedTags.clear();
  listInvalidatedAt = null;
}
