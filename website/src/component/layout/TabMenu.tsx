'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import TabItem from '@/component/molecule/TabItem';
import { Page } from '@/enum/Page';
import styles from './TabMenu.module.css';

const MainTabs = [Page.ABOUT, Page.WORKS, Page.RECRUIT, Page.BLOG];
const SubTabs = [Page.CONTACT];

function lockScroll() {
  const targets: Array<{
    el: HTMLElement;
    overflow: string;
    scrollTop: number;
  }> = [];

  const container =
    document.getElementById('content') ??
    document.querySelector<HTMLElement>('[class*="layout_container"]');

  for (const el of [document.documentElement, document.body, container]) {
    if (!el) continue;
    targets.push({
      el,
      overflow: el.style.overflow,
      scrollTop: el.scrollTop,
    });
    el.style.overflow = 'hidden';
  }

  return () => {
    for (const { el, overflow, scrollTop } of targets) {
      el.style.overflow = overflow;
      el.scrollTop = scrollTop;
    }
  };
}

const TabMenu: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const isCurrent = (page: Page) => {
    if (page === Page.TOP) return pathname === Page.TOP;
    return pathname === page || pathname.startsWith(`${page}/`);
  };

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const unlockScroll = lockScroll();

    toggleRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = [
        toggleRef.current,
        ...(Array.from(
          menuRef.current?.querySelectorAll<HTMLElement>('a[href]') ?? [],
        ) as HTMLElement[]),
      ].filter((element): element is HTMLElement => Boolean(element));

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      unlockScroll();
    };
  }, [isOpen]);

  return (
    <nav className={styles.container} aria-label="ページナビゲーション">
      <button
        ref={toggleRef}
        type="button"
        className={`${styles.menuButton} ${isOpen ? styles.menuButtonOpen : ''}`}
        aria-label={isOpen ? 'ページメニューを閉じる' : 'ページメニューを開く'}
        aria-expanded={isOpen}
        aria-controls="mobile-page-menu"
        onClick={() => setIsOpen((current) => !current)}
      >
        <span className={styles.menuButtonLabel} aria-hidden="true">
          {isOpen ? 'CLOSE' : 'MENU'}
        </span>
        <span className={styles.navicon} aria-hidden="true">
          <span className={styles.line1}></span>
          <span className={styles.line2}></span>
          <span className={styles.line3}></span>
        </span>
      </button>

      <div className={styles.desktopMenu}>
        <div className={styles.mainTabs}>
          {MainTabs.map((page) => (
            <div key={page} className={styles.tab}>
              <TabItem type="primary" page={page} isCurrent={isCurrent(page)} />
            </div>
          ))}
        </div>
        <div className={styles.subTabs}>
          {SubTabs.map((page) => (
            <div key={page} className={styles.tab}>
              <TabItem type="secondary" page={page} />
            </div>
          ))}
        </div>
      </div>

      {isOpen && (
        <div
          ref={menuRef}
          id="mobile-page-menu"
          className={styles.mobileMenu}
          aria-modal="true"
          role="dialog"
          aria-label="ページメニュー"
        >
          <div className={styles.mobileLinks}>
            <div className={styles.mainTabs}>
              {MainTabs.map((page) => (
                <div key={page} className={styles.tab}>
                  <TabItem
                    type="primary"
                    page={page}
                    isCurrent={isCurrent(page)}
                    onClick={() => setIsOpen(false)}
                  />
                </div>
              ))}
            </div>
            <div className={styles.subTabs}>
              {SubTabs.map((page) => (
                <div key={page} className={styles.tab}>
                  <TabItem type="secondary" page={page} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default TabMenu;
