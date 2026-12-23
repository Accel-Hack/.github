import styles from './SelectionFAQArticle.module.css';
import { ChevronRightIcon } from '@heroicons/react/20/solid';
import { ChevronDownIcon } from '@heroicons/react/16/solid';
import React, { Fragment } from 'react';

const flowItems = [
  {
    label: 'Step 01',
    title: 'エントリー',
    description: '希望職種と経験を送信',
  },
  {
    label: 'Step 02',
    title: '書類確認',
    description: '提出内容を確認',
  },
  {
    label: 'Step 03',
    title: '面接',
    description: '仕事内容と希望を確認',
  },
  {
    label: 'Step 04',
    title: '内定',
    description: '条件と入社時期を確認',
  },
];

const faqItems = [
  {
    q: '応募には何が必要ですか？',
    a: '履歴書・職務経歴書をご提出ください。制作物があれば、URLを添えてください。',
  },
  {
    q: '面接や課題は何回ありますか？',
    a: '面接は1~2回。課題の実施などはおこなっておりません。',
  },
  {
    q: '選考にはどのくらいかかりますか？',
    a: '最終的な面接回数にもよりますが、お目安1週間〜2週間ほどで選考の結果は返させていただきます。',
  },
  {
    q: '応募の前に話を聞くことはできますか？',
    a: 'もちろん可能です！このHP内のフォームよりお問い合わせください。',
  },
];
const SelectionFAQArticle: React.FC = () => {
  return (
    <section
      className={styles.wrapper}
      id="section7"
      aria-labelledby="selection-and-faq"
    >
      <div className={styles.section_head}>
        <div className={styles.section_head_index}>07 / Selection & FAQ</div>
        <h2 className={styles.section_head_title} id="selection-and-faq">
          選考の流れ・FAQ
        </h2>
        <div className={styles.section_head_note}>
          エントリーから内定までの流れと、{' '}
          <br className="small_media_visible" />
          よくいただくご質問をまとめました。
        </div>
      </div>

      <div className={styles.section_flow}>
        <h3 className={styles.sub_heading}>選考の流れ</h3>
        <div className={styles.flow_steps}>
          {flowItems.map((item, i) => (
            <Fragment key={i}>
              <div className={styles.card}>
                <div className={styles.label}>{item.label}</div>
                <div className={styles.text_container}>
                  <h4 className={styles.title}>{item.title}</h4>
                  <div className={styles.text_description}>
                    {item.description}
                  </div>
                </div>
              </div>
              {i !== 3 && <ChevronRightIcon className={styles.toggle_flow} />}
            </Fragment>
          ))}
        </div>
      </div>

      <div className={styles.section_faq}>
        <h3 className={styles.sub_heading}>よくある質問</h3>
        <div className={styles.faq_panel}>
          {faqItems.map((item, i) => (
            <details className={styles.faq} key={i}>
              <summary className={styles.question}>
                <div className={styles.q_mark}>Q</div>
                <h4 className={styles.q_text}>{item.q}</h4>
                <ChevronDownIcon className={styles.toggle_faq} />
              </summary>
              <div className={styles.answer}>
                <div className={styles.a_mark}>A</div>
                <div className={styles.a_text}>{item.a}</div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectionFAQArticle;
