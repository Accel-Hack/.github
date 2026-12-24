import React from 'react';
import Link from 'next/link';
import styles from './LinkBox.module.css';
import Cursor from '@/asset/img/common/cursor.svg';

export type LinkBoxSize = 'lg' | 'md' | 'sm';
export type LinkBoxVariant = 'default' | 'blog' | 'contact';
export type CursorVariant = 'default' | 'mint';

type Props = {
  href: string;
  text: string;
  subtext: string;
  size: LinkBoxSize;
  variant?: LinkBoxVariant;
  cursorVariant?: CursorVariant;
  badge?: boolean;
};

const LinkBox: React.FC<Props> = ({
  href,
  text,
  subtext,
  size,
  variant = 'default',
  cursorVariant,
  badge = false,
}) => {
  const sizeClass = styles[`link_box_${size}`];
  const variantClass =
    variant !== 'default' ? styles[`link_box_${variant}`] : '';
  const cursorClass = cursorVariant
    ? styles[`${cursorVariant}_cursor`]
    : styles[`cursor`];
  const textContainer = styles[`link_box_${size}_textContainer`];
  const textClass = styles[`link_box_${size}_text`];
  const variantTextClass =
    variant !== 'default' ? styles[`link_box_${variant}_text`] : '';
  const subtextClass = styles[`link_box_${size}_subtext`];
  const variantSubTextClass =
    variant !== 'default' ? styles[`link_box_${variant}_subtext`] : '';
  const footClass = styles[`foot_${size}`];

  return (
    <Link
      href={href}
      className={`${styles.link_box} ${sizeClass} ${variantClass} `}
    >
      <div className={textContainer}>
        <span className={` ${textClass} ${variantTextClass} `}>{text}</span>
        <span className={` ${subtextClass} ${variantSubTextClass} `}>
          {subtext}
        </span>
        {badge && (
          <div className={styles.mobileBadge}>
            <div className={styles.label}>募集中</div>
          </div>
        )}
      </div>

      <div className={`${styles.foot} ${footClass} `}>
        {badge && (
          <div className={styles.badge}>
            <div className={styles.label}>募集中</div>
          </div>
        )}
        <Cursor className={cursorClass} />
      </div>
    </Link>
  );
};

export default LinkBox;
