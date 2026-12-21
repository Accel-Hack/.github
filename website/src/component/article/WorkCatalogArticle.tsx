'use client';

import Image from 'next/image';
import React, { useMemo, useState } from 'react';
import {
  WORK_CASES,
  WORK_CATEGORIES,
  WORK_SUPPORTS,
  type WorkCase,
  type WorkCategory,
  type WorkSupport,
} from '@/data/workCases';
import styles from './WorkCatalogArticle.module.css';
import Link from 'next/link';
import Cursor from '@/asset/img/common/cursor.svg';
import { Page } from '@/enum/Page';

type CategoryFilter = 'すべて' | WorkCategory;
type SupportFilter = 'すべて' | WorkSupport;

const WorkImage: React.FC<{
  work: WorkCase;
}> = ({ work }) => {
  return (
    <figure className={styles.photoPlaceholder}>
      {work.image ? (
        <Image
          fill
          className={styles.projectPhoto}
          src={work.image.src}
          alt={work.image.alt}
          style={{ objectPosition: work.image.objectPosition ?? 'center' }}
        />
      ) : (
        <div
          className={styles.photoPlaceholder}
          role="img"
          aria-label={`${work.headline}の実績写真は準備中です`}
        >
          <span className={styles.placeholderNumber}>{work.number}</span>
          <span className={styles.placeholderText}>IMAGE PENDING</span>
        </div>
      )}
    </figure>
  );
};

const WorkCatalogArticle: React.FC = () => {
  const [category, setCategory] = useState<CategoryFilter>('すべて');
  const [support, setSupport] = useState<SupportFilter>('すべて');

  const filteredWorks = useMemo(() => {
    return WORK_CASES.filter((work) => {
      const matchesCategory =
        category === 'すべて' || work.category === category;
      const matchesSupport =
        support === 'すべて' || work.supports.includes(support);
      return matchesCategory && matchesSupport;
    });
  }, [category, support]);

  return (
    <div className={styles.page}>
      <section className={styles.sectionHeader} aria-label="works-title">
        <div className={styles.headerLabel}>Project Catalog</div>
        <div className={styles.statement}>領域を横断して、実績を見つける。</div>
        <div className={styles.lead}>
          業界や支援範囲から、AccelHackが向き合ってきたプロジェクトを探せます。
        </div>
      </section>

      <section className={styles.sectionProjects} aria-label="works-lists">
        <div className={styles.filters} aria-label="実績の絞り込み">
          <div className={styles.filterCategoryRow}>
            <span className={styles.filterLabel}>Category</span>
            <div className={styles.filterOptions}>
              {WORK_CATEGORIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`${styles.filterButton} ${
                    category === item ? styles.activeFilter : ''
                  }`}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.filterSupportRow}>
            <span className={styles.filterLabel}>Support</span>
            <div className={styles.filterOptions}>
              {WORK_SUPPORTS.map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`${styles.filterButton} ${
                    support === item ? styles.activeFilter : ''
                  }`}
                  aria-pressed={support === item}
                  onClick={() => setSupport(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={styles.resultCount} aria-label="該当件数">
          該当する実績　{String(filteredWorks.length).padStart(2, '0')}件
        </div>

        <div className={styles.workLists} aria-label="実績一覧">
          {filteredWorks.length > 0 ? (
            <>
              {filteredWorks.map((work) => (
                <Link
                  key={work.id}
                  className={styles.card}
                  href={`${Page.WORKS}/${work.id}`}
                >
                  <WorkImage work={work} />

                  <div className={styles.body}>
                    {work.client && (
                      <p className={styles.clientName}>{work.client}</p>
                    )}
                    <div className={styles.title}>{work.headline}</div>
                    <div className={styles.cardFooter}>
                      <div className={styles.tags}>
                        {work.category} / {work.supports.join(' / ')}
                      </div>
                      <Cursor className={styles.cursor} />
                    </div>
                  </div>
                </Link>
              ))}
            </>
          ) : (
            <p className={styles.emptyState}>
              条件に合う実績がありません。絞り込み条件を変更してください。
            </p>
          )}
        </div>
      </section>

      <section className={styles.sectionContact} aria-label="contact-panel">
        <div className={styles.contactPanel} aria-label="お問い合わせ">
          <div className={styles.panelHeader}>
            <div className={styles.label}>Contact</div>
            <div className={styles.headerHeading}>プロジェクトのご相談</div>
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
    </div>
  );
};

export default WorkCatalogArticle;
