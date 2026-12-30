import { fromMarkdown } from "mdast-util-from-markdown";
import { parseFragment, type DefaultTreeAdapterTypes } from "parse5";
import { visit } from "unist-util-visit";
import { SITE } from "@consts";
import { articlePath, publishedArticles, type Article } from "@lib/articles";

export async function getStaticPaths() {
  return (await publishedArticles()).map(entry => ({
    params: { path: articlePath(entry).slice(1, -1) },
    props: { entry },
  }));
}

// Keep one image per figure (not both themes), or the video and its caption.
function mediaLinks(html: string) {
  const fragment = parseFragment(html);
  let label = "", source = "", caption = "";
  function read(node: DefaultTreeAdapterTypes.Node) {
    if ("tagName" in node) {
      const attr = (name: string) => node.attrs.find(a => a.name === name)?.value;
      if (node.tagName === "img" && !source) {
        label = attr("alt") || "Image";
        source = attr("src") || "";
      }
      if (node.tagName === "video") label = attr("aria-label") || "Video";
      if (node.tagName === "source" && attr("src")) source = attr("src")!;
      if (node.tagName === "figcaption") {
        caption = node.childNodes.map(child => "value" in child ? child.value : "").join("");
      }
    }
    if ("childNodes" in node) node.childNodes.forEach(read);
  }
  read(fragment);
  if (!source) return html;
  return [`[${label}](${new URL(source, SITE.URL)})`, caption].filter(Boolean).join("\n\n");
}

function markdown(entry: Article, canonical: string) {
  const body = entry.body ?? "";
  const edits: { start: number; end: number; value: string }[] = [];
  visit(fromMarkdown(body), node => {
    const start = node.position?.start.offset;
    const end = node.position?.end.offset;
    if (start === undefined || end === undefined) return;
    if (node.type === "html" && node.value.startsWith("<figure")) {
      edits.push({ start, end, value: mediaLinks(node.value) });
    }
    if (node.type === "link" || node.type === "image" || node.type === "definition") {
      const url = new URL(node.url, canonical).href;
      if (node.url && url !== node.url) {
        const offset = body.slice(start, end).lastIndexOf(node.url);
        if (offset >= 0) edits.push({ start: start + offset, end: start + offset + node.url.length, value: url });
      }
    }
  });
  return edits.reverse().reduce((text, { start, end, value }) => text.slice(0, start) + value + text.slice(end), body);
}

export function GET({ props: { entry } }: { props: { entry: Article } }) {
  const canonical = SITE.URL + articlePath(entry);
  const { title, date, updated } = entry.data;
  const lines = [
    `# ${title}`,
    "",
    `By [${SITE.AUTHOR}](${SITE.URL}/manifold/) | Published ${date.toISOString().slice(0, 10)}` +
      (updated ? ` | Updated ${updated.toISOString().slice(0, 10)}` : ""),
    "",
    `[Original article](${canonical})`,
    "",
    markdown(entry, canonical).trim(),
  ];
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
