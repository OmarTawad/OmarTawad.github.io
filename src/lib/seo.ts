export interface PageMeta {
  title: string;
  description: string;
  path: `/${string}`;
  social?: { title?: string; description?: string };
  noindex?: boolean;
}
export function metadata(page: PageMeta, site: URL) {
  const url = new URL(page.path, site);
  if (url.origin !== site.origin || url.hash || url.search)
    throw new Error(
      "Canonical path must belong to this site and omit query and fragment",
    );
  return {
    canonical: url.href,
    ogTitle: page.social?.title ?? page.title,
    ogDescription: page.social?.description ?? page.description,
  };
}
