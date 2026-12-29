import { sanityClient } from '@/lib/sanity';

export interface PageSeoOverride {
  slug: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImageUrl?: string;
  noIndex?: boolean;
  noFollow?: boolean;
  schemaType?: string;
}

async function loadAllPageSeo(): Promise<Map<string, PageSeoOverride>> {
  const map = new Map<string, PageSeoOverride>();
  if (!sanityClient) {
    return map;
  }

  try {
    const rows = await sanityClient.fetch<PageSeoOverride[]>(
      `*[_type == "pageSeo"]{
        "slug": slug.current,
        metaTitle,
        metaDescription,
        keywords,
        canonicalUrl,
        ogTitle,
        ogDescription,
        "ogImageUrl": ogImage.asset->url,
        noIndex,
        noFollow,
        schemaType
      }`
    );
    for (const row of rows ?? []) {
      if (row?.slug) {
        map.set(row.slug, row);
      }
    }
  } catch {
    // Graceful fallback if Sanity is unreachable
  }

  return map;
}

export async function getPageSeo(
  pathname: string,
  fallback: { title: string; description: string }
): Promise<{
  title: string;
  description: string;
  ogImageUrl?: string;
  noIndex?: boolean;
  noFollow?: boolean;
  schemaType?: string;
}> {
  const map = await loadAllPageSeo();
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const match = map.get(normalized);

  return {
    title: match?.metaTitle?.trim() || fallback.title,
    description: match?.metaDescription?.trim() || fallback.description,
    ogImageUrl: match?.ogImageUrl,
    noIndex: match?.noIndex,
  };
}
