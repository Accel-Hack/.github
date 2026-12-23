import React from 'react';
import styles from './ContactPanel.module.css';
import Link from 'next/link';
import Cursor from '@/asset/img/common/cursor.svg';
import { Page } from '@/enum/Page';

const ContactPanel: React.FC = () => {
  return (
    <section className={styles.sectionContact} aria-labelledby="contact-panel">
      <div className={styles.contactPanel} aria-label="お問い合わせ">
        <div className={styles.panelHeader}>
          <div className={styles.label}>Contact</div>
          <h2 className={styles.headerHeading} id="contact-panel">
            プロジェクトのご相談
          </h2>
          <div className={styles.headerLead}>
            課題の整理から設計・開発まで、どの段階からでもご相談いただけます。まずはお気軽にお問い合わせください。
          </div>
        </div>

        <Link className={styles.contactBotton} href={Page.CONTACT}>
          <div className={styles.textWrapper}>
            <div className={styles.headerLabel}>Contact</div>
            <div className={styles.text}>お問い合わせ</div>
          </div>
          <Cursor className={styles.cursor} />
        </Link>
      </div>
    </section>
  );
};

export default ContactPanel;
