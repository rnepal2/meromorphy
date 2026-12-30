import rss from "@astrojs/rss";
import { articlePath, publishedArticles } from "@lib/articles";
import { HOME, SITE } from "@consts";

type Context = {
  site: string
}

export async function GET(context: Context) {
  const items = await publishedArticles();

  return rss({
    title: SITE.NAME,
    description: HOME.DESCRIPTION,
    site: context.site,
    items: items.map((item) => ({
      title: item.data.title,
      description: item.data.description,
      pubDate: item.data.date,
      link: articlePath(item),
    })),
  });
}
