import React from 'react';
import styles from './ContentHeader.module.css';

import PullDown, { NavItem } from './PullDown';

type Props = {
  caption: string;
  navItems?: NavItem[];
  placeHolder?: boolean;
};

const ContentHeader: React.FC<Props> = ({
  caption,
  navItems,
  placeHolder,
}: Props) => {
  return (
    <div className={styles.content_header}>
      <span className={styles.caption}>{caption}</span>

      {navItems && navItems.length > 0 && (
        <PullDown navItems={navItems} placeHolder={placeHolder} />
      )}
    </div>
  );
};

export default ContentHeader;
