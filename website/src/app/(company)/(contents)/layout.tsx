'use client';

import React from 'react';
import TabMenu from '@/component/layout/TabMenu';
import styles from './layout.module.css';

import ContentHeader from '@/component/molecule/ContentHeader';
import { usePathname } from 'next/navigation';
import { NavItem } from '@/component/molecule/PullDown';
import ContentFooter from '@/component/layout/ContentFooter';
import Footer from '@/component/layout/Footer';
import SmallMediaFooter from '@/component/layout/SmallMediaFooter';
import { Page } from '@/enum/Page';
import AccelHackLogo from '@/asset/img/layout/background_side_logo.svg';

const titleMap: { [key: string]: string } = {
  about: 'About',
  services: 'Service',
  service: 'Works',
  recruit: 'Recruit',
  blog: 'Blog',
  news: 'News',
};

const navItemMap: { [key: string]: NavItem[] } = {
  about: [
    {
      id: 'section1',
      num: '01',
      title: 'ミッション',
    },
    {
      id: 'section2',
      num: '02',
      title: '2人の視点',
    },
    {
      id: 'section3',
      num: '03',
      title: '3つの行動指針',
    },
    {
      id: 'section4',
      num: '04',
      title: '思いを形にしている仕組み',
    },
    {
      id: 'section5',
      num: '05',
      title: '会社概要',
    },
    {
      id: 'section6',
      num: '06',
      title: 'アクセス',
    },
  ],
  services: [
    {
      id: 'section1',
      num: '01',
      title: 'AI導入支援',
    },
    {
      id: 'section2',
      num: '02',
      title: 'システム開発',
    },
    {
      id: 'section3',
      num: '03',
      title: '進め方',
    },
    {
      id: 'section4',
      num: '04',
      title: '自社プロダクト',
    },
  ],
  recruit: [
    {
      id: 'section1',
      num: '01',
      title: '採用メッセージ',
    },
    {
      id: 'section2',
      num: '02',
      title: '代表の挨拶',
    },
    {
      id: 'section3',
      num: '03',
      title: 'AccelHackでできる仕事',
    },
    {
      id: 'section4',
      num: '04',
      title: '働く魅力',
    },
    {
      id: 'section5',
      num: '05',
      title: '働き方・制度',
    },
    {
      id: 'section6',
      num: '06',
      title: '募集ポジション',
    },
    {
      id: 'section7',
      num: '07',
      title: '選考の流れ・FAQ',
    },
    {
      id: 'section8',
      num: '08',
      title: '応募・カジュアル面談',
    },
  ],
};

const linkMap: { [key: string]: { text: string; url: string } } = {
  works: {
    text: '実績一覧へ戻る',
    url: Page.WORKS,
  },
  news: {
    text: 'お知らせ一覧へ戻る',
    url: Page.NEWS,
  },
};

const placeHolder: { [key: string]: boolean } = {
  about: true,
  recruit: false,
};

export default function ContentLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(Boolean);
  const page = pathSegments[0] || '';
  const isDetail = pathSegments.length > 1;
  const title = titleMap[page] || 'Accel Hack';

  return (
    <div className={styles.scene}>
      <div className={styles.container} id="content">
        <div className={styles.content_wrapper}>
          <div className={styles.content}>
            <ContentHeader
              caption={title}
              navItems={navItemMap[page]}
              placeHolder={placeHolder[page]}
              link={linkMap[page]}
              isDetail={isDetail}
            />
            <div className={styles.article_container} data-article-container>
              <div className={styles.articles}>{children}</div>
            </div>
          </div>
          <div className={styles.tabmenu_container}>
            <TabMenu />
          </div>
        </div>
        <div className="small_media_hidden">
          <footer className={styles.footer} role="contentinfo">
            <ContentFooter />
            <Footer />
          </footer>
        </div>
        <div className="small_media_visible">
          <footer className={styles.small_media_footer} role="contentinfo">
            <SmallMediaFooter />
          </footer>
        </div>
        {/* 左右のAccelHackのレイヤー */}
        <div className="small_media_hidden">
          <div className={`${styles.background} ${styles.bg_responsive}`}>
            <div className={styles.background_logo}>
              <AccelHackLogo
                aria-label="AccelHack"
                className={styles.background_logo_img}
              />
            </div>
            <div className={styles.background_logo}>
              <AccelHackLogo
                aria-label="AccelHack"
                className={styles.background_logo_img}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
