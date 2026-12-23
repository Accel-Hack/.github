import React from 'react';
import styles from './ServiceIntro.module.css';
import Link from 'next/link';
import Cursor from '@/asset/img/common/cursor.svg';

const linkItems = [
  {
    index: 'AI Enablement',
    title: 'AI導入支援',
    desc: 'Microsoft 365 / Copilotの活用や、\nClaudeの安全な導入、\n社内向けの研修まで支援します。',
    href: '#section1',
  },
  {
    index: 'Development',
    title: 'システム開発',
    desc: '生成AIを組み込んだシステムの開発や\n受託開発、他社が作ったシステムの\n保守の引き継ぎに対応します。',
    href: '#section2',
  },
  {
    index: 'Products',
    title: '自社プロダクト',
    desc: '業種や課題に合わせて開発した、\nAccelHackの自社プロダクトを\n紹介します。',
    href: '#section4',
  },
];

const ServiceIntro: React.FC = () => {
  return (
    <section
      className={styles.section}
      aria-labelledby="service-intro"
      id="section0"
    >
      <div className={styles.intro}>
        <div className={styles.introHead}>
          <div className={styles.index}>Our Services</div>
          <h1 className={styles.catch} id="service-intro">
            AIと開発の力で、
            <br className="small_media_visible" />
            アイデアを
            <br className="small_media_visible" />
            形にする。
          </h1>
        </div>
        <div className={styles.introLead}>
          AccelHackは、生成AIの導入支援とシステム開発で企業の課題に応えるとともに、自社プロダクトを通じて新しい価値を世の中に届けています。
        </div>
      </div>
      <div className={styles.entries}>
        {linkItems.map((item, index) => (
          <Link className={styles.entry} href={item.href} key={index}>
            <div className={styles.textContainer}>
              <div className={styles.index}>{item.index}</div>
              <h2 className={styles.title}>{item.title}</h2>
              <div className={styles.desc}>{item.desc}</div>
            </div>

            <div className={styles.linkFooter}>
              <Cursor className={styles.cursor} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ServiceIntro;
