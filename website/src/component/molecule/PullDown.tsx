'use client';
import React, { useEffect, useRef, useId } from 'react';
import styles from './PullDown.module.css';
import { ChevronDownIcon } from '@heroicons/react/16/solid';

export interface NavItem {
  id: string;
  num: string;
  title: string;
}

type Props = {
  navItems: NavItem[];
  placeHolder?: boolean;
};

const PullDown: React.FC<Props> = ({ navItems, placeHolder }: Props) => {
  const navItemList = placeHolder
    ? [
        {
          id: 'section0',
          num: '',
          title: 'セクションを選ぶ',
        },
        ...navItems,
      ]
    : navItems;
  const [isOpen, setIsOpen] = React.useState(false);
  const [activeId, setActiveId] = React.useState(navItemList[0].id);
  const pullDownRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (!pullDownRef.current) return;
      const target = event.target as Node;
      if (!pullDownRef.current.contains(target)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    const scrollContent = document.getElementById('content');

    if (!scrollContent) return;

    const checkIsAtBottom = () => {
      const scrollHeight = scrollContent.scrollHeight;
      const innerHeight = scrollContent.clientHeight;
      const scrollY = scrollContent.scrollTop;

      return innerHeight + scrollY >= scrollHeight - 20;
    };

    const option = {
      root: scrollContent,
      rootMargin: '-100px 0px -90% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver(changeSection, option);

    const targets = navItemList.map((item) => document.getElementById(item.id));
    targets.forEach((target) => {
      if (target) {
        observer.observe(target);
      }
    });

    function changeSection(entries: IntersectionObserverEntry[]) {
      if (checkIsAtBottom()) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    }

    const handleScroll = () => {
      if (checkIsAtBottom()) {
        const lastItem = navItemList[navItemList.length - 1];
        if (lastItem) {
          setActiveId(lastItem.id);
        }
      }
    };

    scrollContent.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      scrollContent.removeEventListener('scroll', handleScroll);
    };
  }, [navItems]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className={styles.pulldown} ref={pullDownRef}>
      <div className={styles.button_container}>
        {navItemList.map((item, i) => (
          <button
            className={`${styles.button} ${
              activeId === item.id ? styles.is_visible : styles.is_hidden
            }`}
            onClick={() => setIsOpen((isOpen) => !isOpen)}
            aria-expanded={isOpen}
            aria-controls={menuId}
            key={i}
            ref={buttonRef}
          >
            <React.Fragment>
              <span className={styles.button_value}>
                <span className={styles.index}>Index</span>
                <span className={styles.num}>{item.num}</span>
                <span className={styles.button_title}>{item.title}</span>
              </span>

              <ChevronDownIcon
                className={isOpen ? styles.toggle_open : styles.toggle}
              />
            </React.Fragment>
          </button>
        ))}
      </div>
      {isOpen && (
        <ul className={styles.section_menu} id={menuId}>
          {navItems.map((item, i) => (
            <li key={i}>
              <a
                className={styles.item}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveId(item.id);
                  setIsOpen(false);
                }}
              >
                <span className={styles.num}>{item.num}</span>
                <span className={styles.item_title}>{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PullDown;
