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

export async function fetchLatestNoteBlogs(
  rssUrl: string,
  limit: number = 6,
): Promise<NoteBlog[]> {
  try {
    const response = await fetch(rssUrl, { next: { revalidate: 3600 } });

    if (!response.ok) {
      throw new Error(`HTTPエラー: ${response.status}`);
    }

    const xmlText = await response.text();
    const feed = await parser.parseString(xmlText);

    return feed.items.slice(0, limit).map((item) => {
      let formattedDate = 'unknown';
      if (item.pubDate) {
        const dateObj = new Date(item.pubDate);
        formattedDate = dateObj.toLocaleString('ja-JP', {
          timeZone: 'Asia/Tokyo',
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        });
      }

      return {
        title: item.title ?? 'タイトルなし',
        link: item.link ?? '',
        date: formattedDate,
        image: item['media:thumbnail'] ?? null,
      };
    });
  } catch (error) {
    console.error('noteのRSS取得エラー:', error);
    return [];
  }
}
