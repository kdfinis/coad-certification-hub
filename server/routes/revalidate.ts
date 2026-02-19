/**
 * Webhook endpoint for on-demand revalidation of registry/expert data.
 * Configure Supabase Database Webhooks to POST here on experts table changes.
 * Uses in-memory cache invalidation (see server/lib/registry-cache.ts): slug/list
 * and tag-based. Tag 'experts' invalidates all shared expert data; tag `expert-${slug}`
 * invalidates only that expert's caches.
 */
import express from 'express';
import {
  invalidateExpert,
  invalidateExpertsList,
  invalidateTag,
} from '../lib/registry-cache';

const router = express.Router();

const REVALIDATE_SECRET = process.env.REVALIDATE_SECRET;

export async function POST(
  req: express.Request,
  res: express.Response
): Promise<void> {
  const secret =
    req.query.secret === undefined
      ? req.headers['x-revalidate-secret'] as string | undefined
      : (req.query.secret as string);

  if (!REVALIDATE_SECRET || secret !== REVALIDATE_SECRET) {
    res.status(401).json({ message: 'Invalid secret' });
    return;
  }

  try {
    const body = req.body as {
      type?: string;
      table?: string;
      record?: { slug?: string };
      old_record?: { slug?: string };
      payload?: { type?: string; table?: string; record?: { slug?: string }; old_record?: { slug?: string } };
    };

    // Supabase sometimes wraps payload in { payload: { ... } }
    const payload = body.payload ?? body;
    const { type, table, record, old_record } = payload;

    if (table !== 'experts') {
      res.json({ revalidated: false, reason: 'Not experts table' });
      return;
    }

    const slugsToInvalidate: string[] = [];

    if (type === 'INSERT' || type === 'UPDATE') {
      if (record?.slug) slugsToInvalidate.push(record.slug);
      // On UPDATE, if slug changed, invalidate old slug so old URL reflects 404 / redirect
      if (type === 'UPDATE' && old_record?.slug && old_record.slug !== record?.slug) {
        slugsToInvalidate.push(old_record.slug);
      }
    } else if (type === 'DELETE') {
      if (old_record?.slug) slugsToInvalidate.push(old_record.slug);
    }

    for (const slug of slugsToInvalidate) {
      invalidateExpert(slug);
      invalidateTag(`expert-${slug}`);
    }
    invalidateExpertsList();
    invalidateTag('experts');

    const tags = ['experts', ...slugsToInvalidate.map((s) => `expert-${s}`)];
    const paths =
      slugsToInvalidate.length > 0
        ? [
            ...slugsToInvalidate.map((s) => `/registry/experts/${s}`),
            '/registry',
          ]
        : ['/registry'];

    res.json({
      revalidated: true,
      slugs: slugsToInvalidate,
      tags,
      paths,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Revalidation error:', error);
    res.status(500).json({
      revalidated: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}

// Express route registration
router.post('/', (req, res) => {
  POST(req, res);
});

export default router;
