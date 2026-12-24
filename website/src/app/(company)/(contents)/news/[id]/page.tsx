import React from 'react';
import NEWSES from '@/data/news.json';
import styles from './page.module.css';
import AccelHackLogo from '@/asset/img/top/logo.svg';
import Cursor from '@/asset/img/common/cursor.svg';
import Link from 'next/link';
import Image from 'next/image';
import { Page } from '@/enum/Page';

type NEWSES = {
  newses: {
    date: string;
    title: string;
    thumbnail: string;
    description: string;
    paragraph?: string[];
    content1?: { subHeading: string; text: string };
    content2?: {
      subHeading: string;
      text: string;
      linkText?: string;
      link?: string;
    };
  }[];
};

export async function generateStaticParams(): Promise<{ id: string }[]> {
  return NEWSES.map((n: { date: string }) => ({
    id: n.date,
  }));
}

const NewsIdPage = async ({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) => {
  const { id } = await params;

  const article = NEWSES.find((n: { date: string }) => n.date === id);

  return (
    <>
      {article ? (
        <section className={styles.section} aria-labelledby="news-article">
          <div className={styles.articleHead}>
            <div className={styles.date}>{article.date}</div>
            <h1 className={styles.headTitle} id="news-article">
              {article.title}
            </h1>
          </div>
          <div className={styles.imgWrapper}>
            {article.thumbnail != '' ? (
              <Image
                src={article.thumbnail}
                alt={article.title}
                className={styles.img}
                fill
              />
            ) : (
              <AccelHackLogo aria-label="NoImage" className={styles.logo} />
            )}
          </div>
          <div className={styles.articleBody}>
            <div className={styles.block}>
              <div className={styles.paragraph}>{article.paragraph[0]}</div>
              <div className={styles.paragraph}>{article.paragraph[1]}</div>
            </div>
            <div className={styles.block}>
              <div className={styles.subHeading}>
                {article.content1.subHeading}
              </div>
              <div className={styles.paragraph}>{article.content1.text}</div>
            </div>
            <div className={styles.block}>
              <div className={styles.subHeading}>
                {article.content2.subHeading}
              </div>
              <div className={styles.paragraph}>{article.content2.text}</div>
              <a
                className={styles.link}
                href={article.content2.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {article.content2.linkText}
              </a>
            </div>
          </div>
        </section>
      ) : (
        <div>お探しのページは存在しません</div>
      )}
      <section className={styles.footer} aria-labelledby="other-news">
        <div className={styles.footerHead}>
          <div className={styles.sectionHead}>
            <div className={styles.category}>Other News</div>
            <h2 className={styles.heading} id="other-news">
              その他のお知らせ
            </h2>
          </div>
          <Link className={styles.linkBox} href={Page.NEWS}>
            <div className={styles.text}>お知らせ一覧を見る</div>
            <Cursor className={styles.linkCursor} />
          </Link>
        </div>
        <div className={styles.list}>
          {NEWSES.filter((news) => news.date !== id)
            .slice(0, 3)
            .map((news) => (
              <Link
                href={`/news/${news.date}`}
                className={styles.item}
                key={news.date}
              >
                <div className={styles.mobileTextHead}>
                  <div className={styles.date}>{news.date}</div>
                  <div className={styles.textTitle}>{news.title}</div>
                </div>
                <div className={styles.row}>
                  <div className={styles.thumnailWrapper}>
                    {news.thumbnail != '' ? (
                      <Image
                        src={news.thumbnail}
                        alt={news.title}
                        className={styles.img}
                        fill
                      />
                    ) : (
                      <AccelHackLogo
                        aria-label="NoImage"
                        className={styles.logo}
                      />
                    )}
                  </div>
                  <div className={styles.rowRight}>
                    <div className={styles.textArea}>
                      <div className={styles.date}>{news.date}</div>
                      <div className={styles.textTitle}>{news.title}</div>
                      <div className={styles.summary}>{news.description}</div>
                    </div>
                    <Cursor className={styles.itemCursor} />
                  </div>
                </div>
              </Link>
            ))}
        </div>
        <Link className={styles.mobileLinkBox} href={Page.NEWS}>
          <div className={styles.text}>お知らせ一覧を見る</div>
          <Cursor className={styles.linkCursor} />
        </Link>
      </section>
    </>
  );
};

export default NewsIdPage;
