'use client';
import { Page } from '@/enum/Page';
import styles from './TabItem.module.css';
import Link from 'next/link';
import Cursor from '@/asset/img/common/cursor.svg';

type Props = {
  page: Page;
  type: 'primary' | 'secondary';
  isCurrent?: boolean;
  onClick?: () => void;
};

const TabItem: React.FC<Props> = ({
  page,
  type = 'primary',
  isCurrent = false,
  onClick,
}: Props) => {
  const item = (page: Page) => {
    switch (page) {
      case Page.ABOUT:
        return { caption: 'About', detail: '私たちについて' };
      case Page.SERVICE:
        return { caption: 'Service', detail: '支援メニュー' };
      case Page.WORKS:
        return { caption: 'Works', detail: '実績一覧' };
      case Page.RECRUIT:
        return { caption: 'Recruit', detail: '採用情報' };
      case Page.BLOG:
        return { caption: 'Blog', detail: '技術ブログ' };
      case Page.CONTACT:
        return { caption: 'Contact', detail: 'お問い合わせ' };
      default:
        return { caption: '', detail: '' };
    }
  };

  const { caption, detail } = item(page);

  return (
    <Link
      href={page}
      className={`${styles.container} ${isCurrent ? styles.current : ''}`}
      aria-current={isCurrent ? 'page' : undefined}
      onClick={onClick}
    >
      <div
        className={`${styles.content} ${type == 'primary' ? styles.primary : styles.secondary}`}
      >
        <div className={styles.label}>
          <div className={styles.title}>{caption}</div>
          <div className={styles.sub}>{detail}</div>
        </div>

        {isCurrent ? null : <Cursor className={styles.cursor} />}
      </div>
    </Link>
  );
};

export default TabItem;
