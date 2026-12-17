import React from 'react';
import fetchLatestNoteBlogs from '@/lib/blog_note';
import styles from './page.module.css';
import Image from 'next/image';
import Cursor from '@/asset/img/common/cursor.svg';
import Link from 'next/link';

const NOTE_BLOGS = await fetchLatestNoteBlogs(
  'https://note.com/accelhack/rss',
  6,
);

const NOTE_URL = 'https://note.com/accelhack';

const BlogPage: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.lead}>
        AccelHackの開発チームが、社内ツールの開発や技術の工夫をnoteで発信しています。
      </div>
      <div className={styles.blogList}>
        {NOTE_BLOGS.map((blog) => (
          <Link className={styles.blog} href={blog.link} key={blog.link}>
            <div className={styles.imgArea}>
              {blog.image && (
                <Image
                  className={styles.img}
                  src={blog.image}
                  alt={blog.title}
                  fill
                />
              )}
            </div>
            <div className={styles.body}>
              <div className={styles.date}>{blog.date}</div>
              <div className={styles.title}>{blog.title}</div>
              <span className={styles.spacer} />
              <div className={styles.footer}>
                <div className={styles.footerText}>note で読む</div>
                <Cursor className={styles.cardCursor} />
              </div>
            </div>
          </Link>
        ))}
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
