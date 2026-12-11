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
  // const [modalWork, setModalWork] = useState<WorkCase>(WORK_CASES[0]);
  // const dialogRef = useRef<HTMLDialogElement>(null);
  // const modalTriggerRef = useRef<HTMLElement | null>(null);

  const filteredWorks = useMemo(() => {
    return WORK_CASES.filter((work) => {
      const matchesCategory =
        category === 'すべて' || work.category === category;
      const matchesSupport =
        support === 'すべて' ||
        work.supports.map((item) => {
          item.includes(support);
        });
      return matchesCategory && matchesSupport;
    });
  }, [category, support]);

  // const scrollToWork = (work: WorkCase) => {
  //   document
  //     .getElementById(`work-${work.id}`)
  //     ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  // };

  // const openModal = (work: WorkCase, trigger: HTMLElement) => {
  //   setModalWork(work);
  //   modalTriggerRef.current = trigger;
  //   window.requestAnimationFrame(() => dialogRef.current?.showModal());
  // };

  // const closeModal = () => {
  //   dialogRef.current?.close();
  // };

  // const handleDetailKeyDown = (
  //   event: React.KeyboardEvent<HTMLElement>,
  //   work: WorkCase,
  // ) => {
  //   if (event.key !== 'Enter' && event.key !== ' ') return;
  //   event.preventDefault();
  //   openModal(work, event.currentTarget);
  // };

  return (
    <div className={styles.page}>
      <section className={styles.sectionHeader} aria-labelledby="works-title">
        <div className={styles.headerLabel}>Project Catalog</div>
        <div className={styles.statement}>領域を横断して、実績を見つける。</div>
        <div className={styles.lead}>
          業界や支援範囲から、AccelHackが向き合ってきたプロジェクトを探せます。
        </div>
      </section>

      <section className={styles.sectionProjects} aria-labelledby="works-lists">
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
                  href={`/works/${work.id}`}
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

      <section
        className={styles.sectionContact}
        aria-labelledby="contact-panel"
      >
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

      {/* <div className={styles.workDetails} aria-label="実績詳細一覧">
        {WORK_CASES.map((work) => (
          <section
            key={work.id}
            className={styles.workDetail}
            id={`work-${work.id}`}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-controls="work-case-modal"
            aria-label={`${work.headline}を詳しく見る`}
            onClick={(event) => openModal(work, event.currentTarget)}
            onKeyDown={(event) => handleDetailKeyDown(event, work)}
          >
            <div className={styles.sectionBar}>PROJECT / {work.number}</div>
            <div className={styles.detailLayout}>
              <div className={styles.detailCopy}>
                <p className={styles.caseNumber}>
                  CASE {work.number} / {work.category}
                </p>
                {work.client && (
                  <div className={styles.clientRow}>
                    <span>CLIENT</span>
                    <strong>{work.client}</strong>
                  </div>
                )}
                <h2 id={`work-${work.id}-title`}>{work.headline}</h2>
                <p className={styles.summary}>{work.summary}</p>
                <span className={styles.readMore}>
                  INSIDE THE PROJECT
                  <b aria-hidden="true">↗</b>
                </span>
              </div>
              <WorkImage work={work} size="detail" />
            </div>
          </section>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        id="work-case-modal"
        className={styles.modal}
        aria-labelledby="work-modal-title"
        onClose={() => modalTriggerRef.current?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeModal();
        }}
      >
        <div className={styles.modalHeader}>
          <span>INSIDE THE PROJECT / {modalWork.number}</span>
          <button
            type="button"
            aria-label="モーダルを閉じる"
            onClick={closeModal}
          >
            ×
          </button>
        </div>
        <div className={styles.modalScroll}>
          {modalWork.interview && (
            <blockquote className={styles.modalVoice}>
              <span className={styles.voiceLabel}>
                CUSTOMER VOICE / INTERVIEW
              </span>
              <p>{modalWork.interview.quote}</p>
              <footer>{modalWork.interview.attribution}</footer>
            </blockquote>
          )}
          <div className={styles.modalIntroduction}>
            {modalWork.client && (
              <div className={styles.modalClient}>
                <span>CLIENT</span>
                <strong>{modalWork.client}</strong>
              </div>
            )}
            <h2 id="work-modal-title">{modalWork.headline}</h2>
            <p>{modalWork.summary}</p>
          </div>
          <WorkImage work={modalWork} size="modal" />
          <div className={styles.modalStory}>
            {modalWork.story.map((paragraph, index) => (
              <p key={`${modalWork.id}-${index}`}>{paragraph}</p>
            ))}
          </div>
        </div>
      </dialog> */}
    </div>
  );
};

export default WorkCatalogArticle;
