import Parser from 'rss-parser';

export interface NoteBlog {
  title: string;
  link: string;
  date: string;
  image: string | null;
}

type CustomItem = {
  'media:thumbnail'?: string;
};

const parser: Parser<string, CustomItem> = new Parser({
  customFields: {
    item: ['media:thumbnail'],
  },
});

export type NoteBlogsResult = {
  blogs: NoteBlog[];
  hasError: boolean;
};

export default async function fetchLatestNoteBlogs(
  rssUrl: string,
  limit: number = 6,
): Promise<NoteBlogsResult> {
  try {
    const response = await fetch(rssUrl);

    if (!response.ok) {
      throw new Error(`HTTPエラー: ${response.status}`);
    }

    const xmlText = await response.text();
    const feed = await parser.parseString(xmlText);

    const blogs = feed.items
      .filter(
        (item) => typeof item.link === 'string' && item.link.trim().length > 0,
      )
      .slice(0, limit)
      .map((item) => {
        let formattedDate = '日付なし';
        if (item.pubDate) {
          const dateObj = new Date(item.pubDate);
          formattedDate = dateObj.toLocaleString('ja-JP', {
            timeZone: 'Asia/Tokyo',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          });
        }

        return {
          title: item.title ?? 'タイトルなし',
          link: item.link ?? '',
          date: formattedDate,
          image: item['media:thumbnail'] ?? null,
        };
      });
    return { blogs, hasError: false };
  } catch (error) {
    console.error('noteのRSS取得エラー:', error);
    return { blogs: [], hasError: true };
  }
}
