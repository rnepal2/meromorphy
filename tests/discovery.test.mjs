import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import test from "node:test";
import { XMLParser } from "fast-xml-parser";
import { parse } from "parse5";
import { fromMarkdown } from "mdast-util-from-markdown";
import { visit } from "unist-util-visit";

const read = path => readFileSync("dist" + path, "utf8");
const xml = new XMLParser();
const index = read("/llms.txt");
const pages = xml.parse(read("/sitemap-0.xml")).urlset.url.map(item => item.loc);
const articles = xml.parse(read("/rss.xml")).rss.channel.item.map(item => item.link);

function head(url) {
  const html = read(new URL(url).pathname + "index.html");
  const root = parse(html).childNodes.find(node => node.tagName === "html");
  const elements = root.childNodes.find(node => node.tagName === "head").childNodes;
  const byType = type => elements.find(el => el.attrs?.some(a => a.name === "type" && a.value === type));
  const graph = JSON.parse(byType("application/ld+json").childNodes[0].value)["@graph"];
  const alternate = byType("text/markdown")?.attrs.find(a => a.name === "href").value;
  return { graph, alternate, html };
}

test("published HTML, author, RSS and reading index agree", () => {
  const indexed = [];
  visit(fromMarkdown(index), "link", link => {
    if (link.url.endsWith(".md")) indexed.push(link.url);
  });
  assert.deepEqual(indexed.sort(), articles.map(url => url + "index.md").sort());
  for (const url of pages) {
    const { graph, alternate } = head(url);
    const person = graph.find(item => item["@type"] === "Person");
    assert.ok(person.description && index.includes(person.description));
    assert.ok(person.sameAs.every(profile => index.includes(profile)));
    assert.equal(alternate, articles.includes(url) ? url + "index.md" : undefined);
  }
});

test("article text, canonical links, citations and media survive without scripts", () => {
  for (const url of articles) {
    assert.ok(pages.includes(url));
    const { graph, html } = head(url);
    const article = graph.find(item => item.mainEntityOfPage === url);
    const md = read(new URL(url).pathname + "index.md");
    assert.ok(md.startsWith("# " + article.headline) && md.includes(`(${url})`));
    assert.ok(!article.dateModified || article.dateModified >= article.datePublished);
    assert.doesNotMatch(md, /<(figure|iframe|script|video|source)\b/);
    for (const citation of article.citation ?? []) assert.ok(md.includes(citation));
    visit(fromMarkdown(md), "link", link => {
      const target = new URL(link.url);
      if (target.origin !== new URL(url).origin) return;
      if (target.pathname.endsWith("/")) {
        assert.ok(pages.includes(target.origin + target.pathname));
        if (target.hash) assert.ok(read(target.pathname + "index.html").includes(`id="${target.hash.slice(1)}"`));
      } else {
        assert.ok(statSync("dist" + target.pathname).size);
      }
    });
    if (url.includes("04-agentic-")) {
      for (const step of ["Request", "Screen", "Redline", "Fund", "Approve", "Activate"]) {
        assert.ok(html.includes(step) && md.includes(step));
      }
    }
  }
});
