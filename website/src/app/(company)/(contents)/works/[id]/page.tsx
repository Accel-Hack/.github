import Image from 'next/image';
import React from 'react';
import { notFound } from 'next/navigation';
import { WORK_CASES, type WorkCase } from '@/data/workCases';
import styles from './page.module.css';
import Link from 'next/link';
import Cursor from '@/asset/img/common/cursor.svg';
import { Page } from '@/enum/Page';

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

const projectStoryHead = [
  { index: '01', title: '背景と課題' },
  { index: '02', title: '選ばれた理由と進め方' },
  { index: '03', title: '導入後の成果' },
];

export async function generateStaticParams() {
  return WORK_CASES.map((work) => ({
    id: work.id,
  }));
}

export default async function WorksDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const work = WORK_CASES.find((work) => work.id === id);
  if (!work) {
    notFound();
  }

  return (
    <div className={styles.page}>
      <section className={styles.introduction} aria-label={'お客様紹介'}>
        <div className={styles.top}>
          <div className={styles.textArea}>
            <div className={styles.message}>
              <div className={styles.clientName}>{work.client}</div>
              <div className={styles.messageTitle}>{work.headline}</div>
              <div className={styles.tags}>
                {work.category} / {work.supports.join(' / ')}
              </div>
            </div>
            <div className={styles.summary}>{work.summary}</div>
          </div>
          <div className={styles.photoArea}>
            {work.image ? (
              <Image
                fill
                className={styles.workPhoto}
                src={work.image.src}
                alt={work.image.alt}
                style={{
                  objectPosition: work.image.objectPosition ?? 'center',
                }}
              />
            ) : (
              <div
                className={styles.photoArea}
                role="img"
                aria-label={`${work.headline}の実績写真は準備中です`}
              >
                <span className={styles.placeholderNumber}>{work.number}</span>
                <span className={styles.placeholderText}>IMAGE PENDING</span>
              </div>
            )}
          </div>
          <div className={styles.mobileSummary}>{work.summary}</div>
        </div>
      </section>

      {work.interview && (
        <section className={styles.section} aria-label={'お客様の声'}>
          <div className={styles.sectionHead}>
            <div className={styles.headLabel}>Customer Voice</div>
            <div className={styles.heading}>お客様の声</div>
          </div>
          <div className={styles.realVoice}>
            <div className={styles.quote}>{work.interview.quote}</div>
            <div className={styles.source}>{work.interview.attribution}</div>
          </div>
        </section>
      )}

      <section className={styles.section} aria-label={'プロジェクトの経緯'}>
        <div className={styles.sectionHead}>
          <div className={styles.headLabel}>Project Story</div>
          <div className={styles.heading}>プロジェクトの経緯</div>
        </div>

        <div className={styles.story}>
          {projectStoryHead.map((head, index) => (
            <div
              className={`${styles.row} ${index === 2 ? styles.rowLast : ''}`}
              key={head.index}
            >
              <div className={styles.rowHead}>
                <div className={styles.headLabel}>{head.index}</div>
                <div className={styles.rowHeading}>{head.title}</div>
              </div>
              <div className={styles.rowBody}>{work.story[index]}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-label={'その他の実績'}>
        <div className={styles.head}>
          <div className={styles.sectionHead}>
            <div className={styles.headLabel}>Other Works</div>
            <div className={styles.heading}>その他の実績</div>
          </div>
          <Link className={styles.link} href={`/service`}>
            <div className={styles.linkText}>実績一覧を見る</div>
            <Cursor className={styles.headCursor} />
          </Link>
        </div>

        <div className={styles.cards}>
          {WORK_CASES.filter((item) => item.id !== work.id)
            .slice(0, 3)
            .map((work) => (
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
        </div>
      </section>

      <section className={styles.sectionContact} aria-label={'お問い合わせ'}>
        <div className={styles.contactPanel}>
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
}
