/**
 * Listings Google shows as "Temporarily closed". They stay published and
 * listed, with a label.
 * Remove a slug here when the place reopens (or archive it if permanently closed).
 * None right now: creekbread-whistler reopened (Google Maps, Dec 4, 2026).
 */
export const TEMPORARILY_CLOSED_SLUGS: ReadonlySet<string> = new Set<string>();

export function isTemporarilyClosed(slug: string | null | undefined): boolean {
  return !!slug && TEMPORARILY_CLOSED_SLUGS.has(slug);
}
