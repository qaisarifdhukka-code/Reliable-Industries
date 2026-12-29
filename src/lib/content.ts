import { sanityClient } from '@/lib/sanity';

export interface PageContentOverride {
  slug: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroImageUrl?: string;
  bodyHeading?: string;
  bodyText?: string;
  longSeoContent?: unknown;
}

async function loadAllPageContent(): Promise<Map<string, PageContentOverride>> {
  const map = new Map<string, PageContentOverride>();
  if (!sanityClient) {
    return map;
  }

  try {
    const rows = await sanityClient.fetch<PageContentOverride[]>(
      `*[_type == "pageContent"]{
        "slug": slug.current,
        heroTitle,
        heroSubtitle,
        "heroImageUrl": heroImage.asset->url,
        bodyHeading,
        bodyText,
        longSeoContent
      }`
    );
    for (const row of rows ?? []) {
      if (row?.slug) {
        map.set(row.slug, row);
      }
    }
  } catch {
    // Graceful fallback
  }

  return map;
}

export async function getPageContent(pathname: string): Promise<PageContentOverride | null> {
  const map = await loadAllPageContent();
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  return map.get(normalized) ?? null;
}
