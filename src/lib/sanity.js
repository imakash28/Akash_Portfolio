import { createClient } from '@sanity/client';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';

export const isSanityConfigured = Boolean(projectId);

export const sanityClient = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2024-01-01',
      useCdn: true,
    })
  : null;

/**
 * Fetches a GROQ query from Sanity if configured, otherwise (or on any failure)
 * resolves to the static fallback so the site always renders something sensible
 * without requiring the CMS to be set up first.
 */
export async function fetchWithFallback(query, fallback) {
  if (!isSanityConfigured) return fallback;
  try {
    const result = await sanityClient.fetch(query);
    if (result === null || result === undefined || (Array.isArray(result) && result.length === 0)) {
      return fallback;
    }
    return result;
  } catch (err) {
    console.warn('Sanity fetch failed, using local fallback content:', err.message);
    return fallback;
  }
}
