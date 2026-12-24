import React from 'react';
import Image from 'next/image';
import styles from './NewsListArticle.module.css';
import AccelHackLogo from '@/asset/img/top/logo.svg';
import Cursor from '@/asset/img/common/cursor.svg';
import Link from 'next/link';

type Props = {
  newses: {
    date: string;
    title: string;
    thumbnail: string;
    description: string;
    content1?: { subHeading: string; text: string };
    content2?: {
      subHeading: string;
      text: string;
      linkText?: string;
      link?: string;
    };
  }[];
};

const NewsListArticle: React.FC<Props> = ({ newses }: Props) => {
  return (
    <div className={styles.list}>
      {newses.map((news, i) => (
        <React.Fragment key={i}>
          <Link className={styles.item} href={`/news/${news.date}`}>
            <div className={styles.imgWrapper}>
              {news.thumbnail != '' ? (
                <Image
                  src={news.thumbnail}
                  alt={news.title}
                  className={styles.img}
                  fill
                />
              ) : (
                <AccelHackLogo aria-label="NoImage" className={styles.logo} />
              )}
            </div>
            <div className={styles.text}>
              <div className={styles.date}>{news.date}</div>
              <div className={styles.title}>{news.title}</div>
              <div className={styles.description}>{news.description}</div>
            </div>
            <Cursor className={styles.cursor} />
          </Link>

          <Link
            className={styles.mobileItem}
            href={`/news/${news.date}`}
            key={i}
          >
            <div className={styles.head}>
              <div className={styles.date}>{news.date}</div>
              <div className={styles.title}>{news.title}</div>
            </div>

            <div className={styles.row}>
              <div className={styles.imgWrapper}>
                {news.thumbnail != '' ? (
                  <Image
                    src={news.thumbnail}
                    alt={news.title}
                    className={styles.img}
                    fill
                  />
                ) : (
                  <AccelHackLogo aria-label="NoImage" className={styles.logo} />
                )}
              </div>
              <div className={styles.descContent}>
                <div className={styles.description}>{news.description}</div>
                <div className={styles.cursorContent}>
                  <Cursor className={styles.cursor} />
                </div>
              </div>
            </div>
          </Link>
        </React.Fragment>
      ))}
    </div>
  );
};

export default NewsListArticle;
