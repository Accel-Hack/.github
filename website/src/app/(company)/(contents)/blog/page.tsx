import React from 'react';
import fetchLatestNoteBlogs from '@/lib/blog_note';
import styles from './page.module.css';
import Image from 'next/image';
import Cursor from '@/asset/img/common/cursor.svg';
import Link from 'next/link';
import AccelHackLogo from '@/asset/img/top/logo.svg';

const NOTE_URL = 'https://note.com/accelhack';
const NOTE_RSS_URL = 'https://note.com/accelhack/rss';

const { blogs, hasError } = await fetchLatestNoteBlogs(NOTE_RSS_URL, 6);

const BlogPage: React.FC = () => {
  if (hasError) {
    return (
      <p>
        記事を読み込めませんでした。
        <a href={NOTE_URL} target="_blank" rel="noopener noreferrer">
          note でご覧ください
        </a>
      </p>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.lead}>
        AccelHackの開発チームが、社内ツールの開発や技術の工夫をnoteで発信しています。
      </div>
      <div className={styles.blogList}>
        {blogs.length === 0 ? (
          <p>
            まだ記事がありません。
            <a href={NOTE_URL} target="_blank" rel="noopener noreferrer">
              note でご覧ください
            </a>
          </p>
        ) : (
          blogs.map((blog) => (
            <Link className={styles.blog} href={blog.link} key={blog.link}>
              <div className={styles.imgArea}>
                {blog.image ? (
                  <Image className={styles.img} src={blog.image} alt="" fill />
                ) : (
                  <AccelHackLogo aria-label="NoImage" className={styles.logo} />
                )}
              </div>
              <div className={styles.body}>
                <div className={styles.date}>{blog.date}</div>
                <h2 className={styles.title}>{blog.title}</h2>
                <span className={styles.spacer} />
                <div className={styles.footer}>
                  <div className={styles.footerText}>note で読む</div>
                  <Cursor className={styles.cardCursor} />
                </div>
              </div>
            </Link>
          ))
        )}
      </div>

      <div className={styles.moreView}>
        <Link href={NOTE_URL} className={styles.linkBox}>
          <div className={styles.linkText}>noteですべての記事を見る</div>
          <Cursor className={styles.LinkCursor} />
        </Link>
      </div>
    </section>
  );
};

export default BlogPage;
