import React from 'react';
import styles from './AboutIntro.module.css';

const items = [
  {
    keyword: '「アクセル全開」',
    text1: 'リソース不足で止まっていた\nアイデアを、最速で0→1へ。',
    text2: 'AIやツールを駆使し、\n気軽にできるスピード。',
  },
  {
    keyword: '「妥協ゼロ」',
    text1: '1→100の拡大に耐える、\nきれいな設計・実装・仕上がり。',
    text2: 'スピードを言い訳に\n質を落とさない誠実さ。',
  },
];

const AboutIntro: React.FC = () => {
  return (
    <div className={styles.page}>
      <section
        className={styles.panel}
        aria-labelledby="about-intro"
        id="section0"
      >
        <div className={styles.diamond}></div>
        <div className={styles.title}>ACCELHACK/ABOUT</div>
        <h1 className={styles.catch} id="about-intro">
          アクセル全開、
          <br className="small_media_visible" />
          妥協ゼロ。
        </h1>
        <div className={styles.tagline}>
          {items.map((item, index) => (
            <div className={styles.item} key={index}>
              <div className={styles.keyword}>{item.keyword}</div>
              <div className={styles.text}>
                {item.text1}
                <br />
                {item.text2}
              </div>
            </div>
          ))}
        </div>
        <div className={styles.mintLine}></div>
      </section>
    </div>
  );
};

export default AboutIntro;
