import { AUTHOR, SITE, SOCIALS } from "@consts";
import { articlePath, markdownURL, publishedArticles, type Article } from "@lib/articles";

const profileNames: Record<string, string> = {
  github: "GitHub", linkedin: "LinkedIn", "twitter-x": "X", "google-scholar": "Google Scholar",
};

export async function GET() {
  const articles = await publishedArticles();
  const list = (collection: Article["collection"]) => articles
    .filter(entry => entry.collection === collection)
    .map(entry => {
      const url = SITE.URL + articlePath(entry);
      return `- [${entry.data.title}](${url}): ${entry.data.description} [Markdown](${markdownURL(entry)})`;
    }).join("\n");

  const body = `# ${SITE.NAME}

> ${AUTHOR.description}

## About and contact

- [${SITE.AUTHOR}](${SITE.URL}/manifold/): Background, research, and selected publications.
- [Contact](${SITE.URL}/interface/): Send a message through the website.
${SOCIALS.map(profile => `- [${profileNames[profile.NAME] ?? profile.NAME}](${profile.HREF})`).join("\n")}

## Artifacts

${list("projects")}

## Residues

${list("blog")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
