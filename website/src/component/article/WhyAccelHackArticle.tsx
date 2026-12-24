// import { div } from 'framer-motion/client';
import FractalDiamond from '../molecule/FractalDiamond';
import styles from './WhyAccelHackArticle.module.css';
import { PlusIcon } from '@heroicons/react/24/outline';
import { Fragment } from 'react';
import Image from 'next/image';

const items = [
  {
    title: 'AIを仕事の力にする',
    description: 'AIを活用しながら、\n設計や判断に向き合う。',
    example_text: '実装の下書きをAIで作り、\n人が品質を確かめる。',
    image: '',
  },
  {
    title: '何をつくるかから関わる',
    description: '顧客の課題を理解し、解決策を考える。',
    example_text: '依頼された機能だけでなく、\n業務全体から提案する。',
    image: '',
  },
];

const WhyAccelHackArticle: React.FC = () => {
  return (
    <section
      className={styles.wrapper}
      id="section4"
      aria-labelledby="why-accelHack"
    >
      <div className={styles.section_head}>
        <div className={styles.section_head_index}>04 / Why AccelHack</div>
        <h2 className={styles.section_head_title} id="why-accelHack">
          働く魅力
        </h2>
        <div className={styles.section_head_intro}>
          AccelHackで働く魅力は、大きく２つあります。
        </div>
      </div>

      <div className={styles.section_main}>
        <div className={styles.cards_container}>
          {items.map((item, i) => (
            <Fragment key={i}>
              {i !== 0 && <PlusIcon className={styles.plus} />}
              <div className={styles.card}>
                <div className={styles.card_image}>
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className={styles.image}
                    />
                  ) : i === 1 ? (
                    <FractalDiamond />
                  ) : (
                    <div className={styles.color_box} />
                  )}
                </div>
                <div className={styles.card_body}>
                  <div className={styles.card_header}>
                    <h3 className={styles.title}>{item.title}</h3>
                    <div className={styles.description}>{item.description}</div>
                  </div>

                  <div className={styles.card_example}>
                    <div className={styles.example_label}>例えば</div>
                    <div className={styles.example_text}>
                      {item.example_text}
                    </div>
                  </div>
                </div>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAccelHackArticle;
