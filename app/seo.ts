const SITE_URL = "https://bad6.onrender.com";
const SHARE_IMAGE = `${SITE_URL}/D6BannerFinal.webp`;

type PageMetaOptions = {
  title: string;
  description: string;
  path: string;
  jsonLd?: Record<string, unknown>;
};

export function pageMeta({ title, description, path, jsonLd }: PageMetaOptions) {
  const url = `${SITE_URL}${path}`;
  const tags = [
    { title },
    { name: "description", content: description },
    { tagName: "link" as const, rel: "canonical", href: url },
    { property: "og:site_name", content: "Bizarre Adventures D6" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: SHARE_IMAGE },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: SHARE_IMAGE },
  ];

  if (jsonLd) {
    return [...tags, { "script:ld+json": jsonLd }];
  }

  return tags;
}
