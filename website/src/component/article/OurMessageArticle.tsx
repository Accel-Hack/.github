import styles from './OurMessageArticle.module.css';
import MemberIshikawa from '@/asset/img/about/member_ishikawa.jpg';
import MemberKawamura from '@/asset/img/about/member_kawamura.jpg';
import Image from 'next/image';

const portraitItems = [
  {
    role: '代表取締役',
    name: '石川 貴大',
    photo: MemberIshikawa,
  },
  {
    role: '代表取締役',
    name: '河村 京介',
    photo: MemberKawamura,
  },
];

const OurMessageArticle: React.FC = () => {
  return (
    <section
      className={styles.wrapper}
      aria-labelledby="our-message"
      id="section2"
    >
      <div className={styles.section_head}>
        <div className={styles.section_head_index}>02 / Our Message</div>
        <h2 className={styles.section_head_title} id="our-message">
          代表の挨拶
        </h2>
      </div>
      <div className={styles.contents}>
        <div className={styles.left}>
          <h3 className={styles.contents_title}>
            問いを持ち、
            <br />
            ともにつくる仲間へ。
          </h3>
          <div className={styles.contents_message}>
            <div className={styles.message_paragraph}>
              私たちが大切にしているのは、技術を使って誰かの困りごとを解決すること
              です。何をつくるべきかを考え、相手の声に耳を傾け、よりよい答えを探し
              ていきたいと考えています。
            </div>
            <>
              自分の考えを持ちながら、違う意見にも向き合える。そんな方と一緒に働き
              たいと思っています。まずは、これまでの経験やこれから挑戦したいことを
              聞かせてください。
            </>
          </div>
        </div>
        <div className={styles.right}>
          {portraitItems.map((item, i) => (
            <div className={`${styles[`container_${i}`]}`} key={i}>
              <div className={styles.imageWrapper}>
                <Image
                  src={item.photo}
                  alt={item.name}
                  fill
                  className={styles.image}
                />
              </div>
              <div className={styles.title}>
                <div className={styles.role}>{item.role}</div>
                <h3 className={styles.name}>{item.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMessageArticle;
