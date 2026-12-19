import type { ComponentType } from "react";
import type { MDXComponents } from "mdx/types";

export interface DocFrontmatter {
  title: string;
  description?: string;
  icon?: string;
}

export interface DocModule {
  default: ComponentType<{ components?: MDXComponents }>;
  frontmatter: DocFrontmatter;
}

// @note every doc is compiled eagerly; the site only has a handful of pages
const docs = import.meta.glob<DocModule>("/content/docs/**/*.mdx", {
  eager: true,
  query: "?collection=docs",
});

const DOCS_PREFIX = "/content/docs/";

// @note resolve a doc by its path relative to content/docs (e.g. "installation/windows.mdx")
export function getDoc(path: string): DocModule | undefined {
  return docs[`${DOCS_PREFIX}${path}`];
}

// @note list every doc path relative to content/docs
export function getDocPaths(): string[] {
  return Object.keys(docs).map((key) => key.slice(DOCS_PREFIX.length));
}
