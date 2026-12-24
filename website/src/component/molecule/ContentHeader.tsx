import React from 'react';
import styles from './ContentHeader.module.css';

import PullDown, { NavItem } from './PullDown';
import Link from 'next/link';
import Cursor from '@/asset/img/common/cursor.svg';

type Props = {
  caption: string;
  navItems?: NavItem[];
  placeHolder?: boolean;
  link?: { text: string; url: string };
  isDetail?: boolean;
};

const ContentHeader: React.FC<Props> = ({
  caption,
  navItems,
  placeHolder,
  link,
  isDetail,
}: Props) => {
  return (
    <div className={styles.content_header}>
      <span className={styles.caption}>{caption}</span>
      {navItems && navItems.length > 0 && (
        <span className={styles.pulldown}>
          <PullDown navItems={navItems} placeHolder={placeHolder} />
        </span>
      )}

      {link && isDetail && (
        <Link className={styles.link} href={link.url}>
          <Cursor className={styles.cursor} />
          <div className={styles.linkText}>{link.text}</div>
        </Link>
      )}

      {link && isDetail && (
        <Link className={styles.link} href={link.url}>
          <Cursor className={styles.cursor} />
          <div className={styles.linkText}>{link.text}</div>
        </Link>
      )}
    </div>
  );
};

export default ContentHeader;
