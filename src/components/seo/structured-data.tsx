// @note structured data (JSON-LD) for search engines, rendered from the root head

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Gurotopia",
  description:
    "A lightweight, flexible Growtopia private server built from scratch with modern C++",
  url: "https://gurotopia.yoruakio.xyz",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://gurotopia.yoruakio.xyz/docs?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Gurotopia",
  url: "https://gurotopia.yoruakio.xyz",
  logo: "https://raw.githubusercontent.com/YoruAkio/ProjectAssets/refs/heads/main/akio/guro/logo.png",
  sameAs: ["https://github.com/gurotopia", "https://discord.gg/zzWHgzaF7J"],
};

export const softwareApplicationStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Gurotopia",
  applicationCategory: "GameServer",
  operatingSystem: "Windows, Linux",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "A lightweight, flexible Growtopia private server built from scratch with modern C++",
  url: "https://gurotopia.yoruakio.xyz",
  downloadUrl: "https://github.com/gurotopia",
};

// @note breadcrumb structured data for docs pages
export function breadcrumbStructuredData(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
