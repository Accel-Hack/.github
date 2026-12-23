import styles from './EntryTalkArticle.module.css';
import ApplyButtonWhite from '@/component/molecule/ApplyButtonWhite';
import { Page } from '@/enum/Page';

const EntryTalkArticle: React.FC = () => {
  return (
    <section
      className={styles.wrapper}
      id="section8"
      aria-labelledby="entry-ad-talk"
      data-content-section-rail
    >
      <div className={styles.section_head}>
        <div className={styles.section_head_index}>08 / Entry & Talk</div>
        <h2 className={styles.section_head_title} id="entry-ad-talk">
          応募・
          <br className="small_media_visible" />
          カジュアル面談
        </h2>
        <div className={styles.section_head_note}>
          応募したい方も、
          <br className="small_media_visible" />
          まずは話を聞いてみたい方も。
          <br className="small_media_visible" />
          こちらからお申し込みください。
        </div>
      </div>

      <div className={styles.section_action}>
        <div className={styles.buttons}>
          <ApplyButtonWhite
            href={Page.CONTACT}
            title="Entry"
            text="選考に応募する"
          />
          <ApplyButtonWhite
            href={Page.CONTACT}
            title="Casual Talk"
            text="カジュアル面談を申し込む"
          />
        </div>
        <div className={styles.note}>
          お申し込みの後の流れ：お申し込み→受付のご連絡→日程の調整（３営業日以内にご連絡します）
        </div>
        <div className={styles.small_media_note}>
          お申し込みの後の流れ
          <br />
          お申し込み→受付のご連絡→日程の調整
          <br />
          （３営業日以内にご連絡します）
        </div>
      </div>
    </section>
  );
};

export default EntryTalkArticle;
