import { getCollection, type CollectionEntry } from "astro:content";
import { fromMarkdown } from "mdast-util-from-markdown";
import { visit } from "unist-util-visit";
import { SITE } from "@consts";

export type Article = CollectionEntry<"blog" | "projects">;

export async function publishedArticles() {
  const [posts, projects] = await Promise.all([getCollection("blog"), getCollection("projects")]);
  return [...posts, ...projects]
    .filter(entry => !entry.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function articlePath(entry: Article) {
  const section = entry.collection === "blog" ? "residues" : "artifacts";
  return `/${section}/${entry.id}/`;
}

export function markdownURL(entry: Article) {
  return new URL(articlePath(entry) + "index.md", SITE.URL).href;
}

// Derive references from the published links, including DOIs with parentheses.
export function articleReferences(entry: Article) {
  const citations = new Set<string>();
  const repositories = new Set<string>();
  const related = new Set<string>();
  if (entry.collection === "projects" && entry.data.repoURL) repositories.add(entry.data.repoURL);
  visit(fromMarkdown(entry.body ?? ""), "link", link => {
    const url = new URL(link.url, new URL(articlePath(entry), SITE.URL));
    if (url.hostname === "doi.org" || url.hostname === "www.nature.com") citations.add(url.href);
    if (url.hostname === "github.com" && url.pathname.startsWith("/rnepal2/")) {
      repositories.add(new URL(url.pathname.split("/").slice(0, 3).join("/"), url).href);
    }
    if (url.origin === SITE.URL && /^\/(artifacts|residues)\//.test(url.pathname)) related.add(url.pathname);
  });
  return {
    citation: citations.size ? [...citations] : undefined,
    mentions: repositories.size || related.size ? [
      ...[...repositories].map(codeRepository => ({ "@type": "SoftwareSourceCode", codeRepository })),
      ...[...related].map(path => ({ "@id": SITE.URL + path + "#webpage" })),
    ] : undefined,
  };
}
