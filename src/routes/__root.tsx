import { createRootRoute, HeadContent, Scripts, Outlet } from "@tanstack/react-router";
import { TanstackProvider } from "fumadocs-core/framework/tanstack";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { NotFound } from "@/components/layout/not-found";
import {
  websiteStructuredData,
  organizationStructuredData,
  softwareApplicationStructuredData,
} from "@/components/seo/structured-data";

import appCss from "../styles.css?url";

const SITE_URL = "https://gurotopia.yoruakio.xyz";
const OG_IMAGE =
  "https://raw.githubusercontent.com/YoruAkio/ProjectAssets/refs/heads/main/akio/guro/og_image.png";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Gurotopia - Open Source Growtopia Private Server" },
      {
        name: "description",
        content:
          "A lightweight, flexible Growtopia private server built from scratch with modern C++. Clean code, unique compiler, and maintained by a dedicated community. No bloated dependencies, truly open-source.",
      },
      {
        name: "keywords",
        content:
          "Growtopia, private server, open source, C++, Gurotopia, game server, growtopia ps, growtopia private server source, growtopia server, gtps, modern C++, lightweight server, from scratch, growtopia source code",
      },
      { name: "author", content: "YoruAkio" },
      { name: "creator", content: "YoruAkio" },
      { name: "publisher", content: "Gurotopia Community" },
      { name: "robots", content: "index, follow" },
      {
        name: "googlebot",
        content: "index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:url", content: SITE_URL },
      { property: "og:title", content: "Gurotopia - Open Source Growtopia Private Server" },
      {
        property: "og:description",
        content:
          "A lightweight, flexible Growtopia private server built from scratch with modern C++. Clean code, unique compiler, and maintained by a dedicated community.",
      },
      { property: "og:site_name", content: "Gurotopia" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Gurotopia - Open Source Growtopia Private Server" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Gurotopia - Open Source Growtopia Private Server" },
      {
        name: "twitter:description",
        content:
          "A lightweight, flexible Growtopia private server built from scratch with modern C++. Clean code, unique compiler, and maintained by a dedicated community.",
      },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "icon", href: "/favicon.ico" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@100..900&display=swap",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(websiteStructuredData) },
      { type: "application/ld+json", children: JSON.stringify(organizationStructuredData) },
      { type: "application/ld+json", children: JSON.stringify(softwareApplicationStructuredData) },
    ],
  }),
  component: RootComponent,
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return <Outlet />;
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          storageKey="theme"
          enableSystem={false}
        >
          <TanstackProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </TanstackProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  );
}
