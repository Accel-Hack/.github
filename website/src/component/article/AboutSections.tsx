import React from 'react';
import Image from 'next/image';
import { Page } from '@/enum/Page';
import MemberIshikawa from '@/asset/img/about/member_ishikawa.jpg';
import MemberKawamura from '@/asset/img/about/member_kawamura.jpg';
import styles from './AboutSections.module.css';
import { CheckIcon, PlusIcon } from '@heroicons/react/20/solid';
import Cursor from '@/asset/img/common/cursor.svg';
import Link from 'next/link';

const members = [
  {
    label: 'Phase 0 → 1',
    role: '代表取締役',
    name: '石川 貴大',
    keyword: 'アイデアを解き放つ力',
    thought:
      'リソース不足で諦められ、\n埋もれていた素晴らしいアイデアを、\n誰もが気軽に、最速で形にできる\nようにする力。',
    values: [
      'AIを使った、最大効率の開発手法',
      '自社プロダクトを出し続けること',
      '技術とビジネスのノウハウを養い、\n提供すること',
    ],
    photo: MemberIshikawa,
    profile: [
      {
        label: '経歴',
        text: '東京大学大学院を卒業後、ダイキン工業株式会社に入社。学生時代よりAIに関わる研究をする傍ら、個人事業主としてシステム開発やサイト開発を手がける。東大アメフト部WARRIORSではSE（システムエンジニア）パートのコーチを務める。',
      },
      {
        label: '得意領域',
        text: 'メーカーDX',
      },
    ],
  },
  {
    label: 'Phase 1 → 100',
    role: '代表取締役',
    name: '河村 京介',
    keyword: '伸ばせる構造をつくる力',
    thought:
      '立ち上げから構造・設計・UIの\n細部まで妥協なく磨き上げ、\n事業拡大に耐える\n「きれいな形」として実現する力。',
    values: [
      '読みやすく、直しやすいこと',
      '長く保守できて、壊れにくいこと',
      '無駄がないこと',
      '仕様書と実装が一致していること',
    ],
    photo: MemberKawamura,
    profile: [
      {
        label: '経歴',
        text: '東京大学大学院を卒業後、ヤフー株式会社（現LINEヤフー株式会社）に入社。学生時代から、複雑なアプリケーションやネットワークの実装に長け、その後、金融システムなど大規模かつ要求値の高いシステムにもユニットマネージャーとして従事',
      },
      {
        label: '得意領域',
        text: 'WEB/iOS/Androidアプリケーション、セキュリティ、クラウドエンジニアリング',
      },
    ],
  },
];

const valueItems = [
  {
    label: '01',
    title: 'User First, Best Fit',
    caption: '相手起点で、最適解を創る',
    text: (
      <>
        意思決定の起点に、ユーザーとその
        <br className="small_media_visible" />
        「本当の目的」を置く。{'\n'}
        言われたまま
        <br className="small_media_visible" />
        作らず、前例にとらわれずゼロベースで
        <br className="small_media_visible" />
        問い直し、{'\n'}
        最も合理的な最適解を提案する。
      </>
    ),
  },
  {
    label: '02',
    title: 'Zero Compromise',
    caption: '妥協ゼロ',
    text: (
      <>
        スピードを言い訳に質を落とさない。
        <br className="small_media_visible" />
        {'\n'}
        見えにくい裏側の設計・コードから
        <br className="small_media_visible" />
        資料・文章まで、{'\n'}
        1→100の拡大に耐える
        <br className="small_media_visible" />
        「きれいな仕事」を最後の1%まで
        <br className="small_media_visible" />
        磨き上げる。
      </>
    ),
  },
  {
    label: '03',
    title: 'Full Throttle Own It',
    caption: 'アクセル全開で、やり切る',
    text: (
      <>
        評論家にならず、自らオーナーとして
        <br className="small_media_visible" />
        動く。{'\n'}
        どんな状況でも足を止めず、
        <br className="small_media_visible" />
        最速で前へ進め、{'\n'}
        掲げた約束は
        <br className="small_media_visible" />
        必ず行動で証明する。
      </>
    ),
  },
];

const cardItems = [
  {
    category: 'AIを使った開発手法',
    heading: '少人数でも、速く、\nきれいに作る',
    description:
      'AIを開発の工程に取り入れ、速さと、\n読みやすく直しやすい作りを両立させる\n手法を磨いています。',
    label: '使う場面',
    value: '自社プロダクト・支援サービス',
    text: '技術ブログを見る',
    href: Page.BLOG,
  },
  {
    category: '自社プロダクト',
    heading: '自分たちのアイデアを、\n世に出し続ける',
    description:
      '旅館・ホテル向けの「めぐる」をはじめ、\n自社のプロダクトを企画から\n開発・運営まで手がけています。',
    label: 'プロダクト',
    value: 'めぐる・AI-Pal・Tenpla',
    text: '自社プロダクトを見る',
    href: Page.WORKS,
  },
  {
    category: '支援サービス',
    heading: 'お客様のアイデアを、\n一緒に形にする',
    description:
      '培った開発手法とノウハウを、\nAI導入支援とシステム開発として、\nお客様に提供しています。',
    label: 'サービス',
    value: 'AI導入支援・システム開発',
    text: '支援サービスを見る',
    href: Page.SERVICE,
  },
];

const companyItems = [
  { label: '社名', value: '株式会社アクセルハック' },
  {
    label: '所在地',
    value: (
      <>
        〒102-0072
        <br className="small_media_visible" />
        {'\n'}東京都千代田区飯田橋1-5-6
        <br className="small_media_visible" />
        協和ビル6A室
      </>
    ),
  },
  { label: '設立', value: '2022年11月' },
  {
    label: '役員',
    value: (
      <>
        代表取締役　石川 貴大
        <br />
        代表取締役　河村 京介
      </>
    ),
  },
  {
    label: '事業内容',
    value: (
      <>
        AI導入支援
        <br className="small_media_visible" />
        （Microsoft365 / Copilotの活用、
        <br className="small_media_visible" />
        Claude / Claude Codeの導入、
        <br className="small_media_visible" />
        セミナー・研修）
        <br className="small_media_visible" />
        {'\n'}
        システム開発
        <br className="small_media_visible" />
        （生成AIを組み込んだシステム開発、
        <br className="small_media_visible" />
        受託開発、保守の引き継ぎ）
        <br className="small_media_visible" />
        {'\n'}自社プロダクトの開発・運営
        <br className="small_media_visible" />
        （めぐる・AI-Pal・Tenpla）
      </>
    ),
  },
];

const AboutSections: React.FC = () => {
  return (
    <>
      <section
        className={styles.section}
        id="section1"
        aria-labelledby="mission"
      >
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>01 / Mission</div>
          <h2 className={styles.sectionHeading} id="mission">
            ミッション
          </h2>
        </div>

        <div className={styles.content}>
          <h3 className={styles.statement}>
            アイデアが、
            <br />
            途中で終わらない
            <br className="small_media_visible" />
            世界へ。
          </h3>
          <div className={styles.contentBody}>
            <div className={styles.contentTitle}>
              0→1で諦めさせない。
              <br />
              1→100で崩れさせない。
            </div>
            <div className={styles.paragraph}>
              アイデアが挫折するポイントは2つあります。
              <br />
              ひとつは、0→1のリソース不足。
              <br />
              もうひとつは、きれいにつくれていなかった
              <br className="small_media_visible" />
              ことによる、
              <br className="small_media_hidden" />
              1→100での拡大の失敗です。
            </div>
            <div className={styles.paragraph}>
              私たちは、この両方を取り除きます。
            </div>
          </div>
        </div>
      </section>

      <section
        className={styles.section}
        id="section2"
        aria-labelledby="perspective"
      >
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>02 / Perspective</div>
          <h2 className={styles.sectionHeading} id="perspective">
            2人の視点
          </h2>
          <div className={styles.intro}>
            0→1と1→100。
            <br className="small_media_visible" />
            アイデアが挫折する2つのポイントを、
            <br />
            2人の代表がそれぞれの力で
            <br className="small_media_visible" />
            取り除きます。
          </div>
        </div>

        <div className={styles.items}>
          {members.map((member, index) => (
            <React.Fragment key={index}>
              <div className={styles.item}>
                <Image
                  className={styles.memberImage}
                  src={member.photo}
                  alt={member.name}
                />
                <div className={styles.itemBody}>
                  <div className={styles.bodyHeading}>
                    <div className={styles.sectionLabel}>{member.label}</div>
                    <div className={styles.nameBox}>
                      <div className={styles.role}>{member.role}</div>
                      <div className={styles.name}>{member.name}</div>
                    </div>
                    <h3 className={styles.keyword}>{member.keyword}</h3>
                  </div>
                  <div className={styles.thought}>
                    <div className={styles.thoughtIntro}>{member.thought}</div>
                    <div className={styles.listLabel}>大切にしていること</div>
                    <div className={styles.list}>
                      {member.values.map((item, index) => (
                        <div className={styles.listItem} key={index}>
                          <CheckIcon className={styles.check} />
                          <div className={styles.listText}>{item}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className={styles.profile}>
                    {member.profile.map((item, index) => (
                      <div className={styles.group} key={index}>
                        <div className={styles.groupLabel}>{item.label}</div>
                        <div className={styles.groupText}>{item.text}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {index === 0 && (
                <div className={styles.plusContainer}>
                  <PlusIcon className={styles.plus} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      <section
        className={styles.section}
        id="section3"
        aria-labelledby="values"
      >
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>03 / Values</div>
          <h2 className={styles.sectionHeading} id="values">
            3つの行動指針
          </h2>
          <div className={styles.intro}>
            AccelHackの全員が、
            <br className="small_media_visible" />
            日々の判断と行動で大切にしていることです。
          </div>
        </div>

        <div className={styles.valuesContent}>
          {valueItems.map((item, index) => (
            <div
              className={`${styles.row} ${styles[`row-${index}`]}`}
              key={index}
            >
              <div className={styles.rowName}>
                <div className={styles.nameLabel}>{item.label}</div>
                <h3 className={styles.nameTitle}>{item.title}</h3>
                <div className={styles.nameCaption}>{item.caption}</div>
              </div>
              <div className={styles.valueText}>{item.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section
        className={styles.section}
        id="section4"
        aria-labelledby="how we work"
      >
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>04 / How We Work</div>
          <h2 className={styles.sectionHeading} id="how we work">
            思いを形にしている仕組み
          </h2>
          <div className={styles.intro}>
            ミッションと行動指針を、
            <br className="small_media_visible" />
            日々の仕事の中で形にしている
            <br className="small_media_visible" />
            3つの仕組みです。
          </div>
        </div>

        <div className={styles.cards}>
          {cardItems.map((item, index) => (
            <div className={styles.card} key={index}>
              <div className={styles.cardBody}>
                <div className={styles.cardTitle}>
                  <div className={styles.category}>{item.category}</div>
                  <h3 className={styles.cardHeading}>{item.heading}</h3>
                </div>
                <div className={styles.description}>{item.description}</div>
                <div className={styles.meta}>
                  <div className={styles.metaRow} key={index}>
                    <div className={styles.metaLabel}>{item.label}</div>
                    <div className={styles.metaValue}>{item.value}</div>
                  </div>
                </div>
              </div>
              <div className={styles.cardFooter}>
                <Link href={item.href} className={styles.linkBox}>
                  <div className={styles.linkText}>{item.text}</div>
                  <Cursor className={styles.cardCursor} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className={styles.section}
        id="section5"
        aria-labelledby="company"
      >
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>05 / Company</div>
          <h2 className={styles.sectionHeading} id="company">
            会社概要
          </h2>
        </div>

        <div className={styles.valuesContent}>
          {companyItems.map((item, index) => (
            <div
              className={`${styles.companyRow} ${styles[`row-${index}`]}`}
              key={index}
            >
              <div className={styles.rowLabel}>{item.label}</div>
              <div className={styles.rowValue}>{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section
        className={styles.section}
        id="section6"
        aria-labelledby="access"
      >
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>06 / Access</div>
          <h2 className={styles.sectionHeading} id="access">
            アクセス
          </h2>
        </div>

        <div className={styles.accessContent}>
          <div className={styles.mapContainer}>
            <iframe
              title="株式会社AccelHackのアクセスマップ"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.123258275786!2d139.7465120769704!3d35.698584329017635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x60188dfcb414068b%3A0x5ee8b5584a10bfa7!2z5qCq5byP5Lya56S-QWNjZWxIYWNr!5e0!3m2!1sen!2sjp!4v1796879430640!5m2!1sen!2sjp"
              style={{ border: 0 }}
              width="100%"
              height="100%"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
          <div className={styles.overview}>
            <div className={`${styles.companyRow} ${styles['row-4']}`}>
              <div className={styles.rowLabel}>最寄り駅</div>
              <div className={styles.rowValue}>
                飯田橋駅
                <br className="small_media_visible" />
                （JR中央・総武線、東京メトロ東西線・
                <br className="small_media_visible" />
                有楽町線・南北線、都営大江戸線）
                <br />
                九段下駅
                <br className="small_media_visible" />
                （東京メトロ東西線・半蔵門線、都営新宿線）
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-panel">
        <div className={styles.contactPanel}>
          <div className={styles.sectionHead}>
            <div className={styles.sectionLabel}>Contact</div>
            <h2 className={styles.sectionHeading} id="contact-panel">
              プロジェクトの
              <br className="small_media_visible" />
              ご相談
            </h2>
            <div className={styles.intro}>
              課題の整理から設計・開発まで、どの段階からでもご相談いただけます。まずはお気軽にお問い合わせください。
            </div>
          </div>
          <Link className={styles.contactButton} href={Page.CONTACT}>
            <div className={styles.textWrapper}>
              <div className={styles.contactLabel}>Contact</div>
              <div className={styles.contactText}>お問い合わせ</div>
            </div>
            <Cursor className={styles.contactCursor} />
          </Link>
        </div>
      </section>
    </>
  );
};

export default AboutSections;
