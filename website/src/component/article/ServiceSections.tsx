import React from 'react';
import Image from 'next/image';
import styles from './ServiceSections.module.css';
import { Page } from '@/enum/Page';
import Link from 'next/link';
import Cursor from '@/asset/img/common/cursor.svg';
import { CheckIcon, ChevronRightIcon } from '@heroicons/react/20/solid';
import futureOfficeImg from '@/asset/img/services/future_office_ai_network.webp';
import modernCloudImg from '@/asset/img/services/modern_cloud_work_space.webp';
import meguruImg from '@/asset/img/service/meguru.jpg';
import AccelHackLogo from '@/asset/img/top/logo.svg';

const AIOfferItems = [
  {
    index: '01',
    heading: 'Microsoft 365 / Copilot の活用',
    desc: '今お使いのMicrosoft 365の中で、Copilotを業務に取り入れる方法を整理し、定着まで支援します。',
  },
  {
    index: '02',
    heading: 'Claude / Claude Code の\n安全な導入',
    desc: '情報の扱いや利用ルールを整えたうえで、Claude / Claude Codeを社内で安全に使える状態をつくります。',
  },
  {
    index: '03',
    heading: 'AI導入セミナー・研修',
    desc: '経営層から現場まで、立場に合わせて生成AIの使い方と注意点をお伝えします。',
  },
];

const AIRequestItems = [
  '今契約しているMicrosoftだけで\nAI効率化を図りたい',
  'Claude / Claude Codeを\n安全に会社に導入したい',
  '社員が生成AIを使いこなせるよう、\n研修を行いたい',
];

const systemOfferItems = [
  {
    index: '01',
    heading: '生成AIを組み込んだ\nシステムの開発',
    desc: '業務の流れに合わせて、生成AIを組み込んだシステムを一から設計・開発します。',
  },
  {
    index: '02',
    heading: '受託開発',
    desc: '要件の整理から設計・実装・リリースまで、ご依頼に合わせて開発します。',
  },
  {
    index: '03',
    heading: '他社が作ったシステムの\n保守の引き継ぎ',
    desc: '既存のシステムを読み解き、仕様を整理したうえで保守・改修を引き継ぎます。',
  },
];

const systemRequestItems = [
  '生成AIを組み込んだシステムを\n一から開発したい',
  'ベンダーロックされてしまった\nシステムの新しい保守先を探したい',
  'システム開発の見積もりが高すぎる。\nもっと安く効率的に作れる\nベンダーに頼みたい',
];

const stepItems = [
  {
    index: 'Step 01',
    heading: 'ヒアリング',
    desc: <>現状の業務や困りごと、{'\n'}目指す姿をお伺いします。</>,
  },
  {
    index: 'Step 02',
    heading: '課題の整理',
    desc: (
      <>
        課題と優先順位を整理し、{'\n'}進め方とお見積りを
        <br className="small_media_hidden" />
        ご提案します。
      </>
    ),
  },
  {
    index: 'Step 03',
    heading: '実装',
    desc: (
      <>
        導入・開発を進めます。{'\n'}途中経過を共有しながら
        <br className="small_media_hidden" />
        調整します。
      </>
    ),
  },
  {
    index: 'Step 04',
    heading: '運用・保守',
    desc: (
      <>
        導入後の定着や改善、{'\n'}システムの保守まで
        <br className="small_media_hidden" />
        継続して支援します。
      </>
    ),
  },
];

const productItems = [
  {
    image: { href: meguruImg, name: 'meguru' },
    category: '旅館・ホテル向け',
    name: 'めぐる',
    desc: 'QRコードを読み取るだけで、お客様の感謝を心付け（チップ）としてスタッフや施設へ届けられる、キャッシュレス心付けサービスです。',
    link: '/services/meguru',
  },
  {
    image: { href: '', name: 'AI-Pal' },
    category: '全企業向け',
    name: 'AI-Pal',
    desc: 'pal（パル）は、ふだんの言葉で仕事を頼める、可愛いAIの相棒です。プロンプトを書かなくても、パルと相談しながら仕事の手順をつくり、使った感想から少しずつ育てられます。育てたパルはチームにシェアして、一人の工夫を組織の力にできます。',
    link: 'https://web.ai-pal.cloud/',
  },
  {
    image: { href: '', name: 'TenPla' },
    category: '全企業向け',
    name: 'TenPla',
    desc: 'TenPlaは、AccelHackの担当者が業務の相談を受け、自社の仕事に合う業務システムを一からつくる超低額のコンサルティングサービスです。初回相談・初期案作成・見積もりまで無料で、試作した画面を実際に触りながら、現場で使える形に仕上げていきます。',
    link: 'https://ten-pla.com/',
  },
];

const ServiceSections: React.FC = () => {
  return (
    <>
      <section
        className={styles.section}
        aria-labelledby="ai-enablement"
        id="section1"
      >
        <div className={styles.intro}>
          <div className={styles.introHead}>
            <div className={styles.index}>01 / AI Enablement</div>
            <h2 className={styles.introHeading} id="ai-enablement">
              AI導入支援
            </h2>
            <div className={styles.lead}>
              生成AIを「試して終わり」にせず、日々の業務で使い続けられる状態をつくります。今お使いの環境を活かしながら、ツールの導入から社内への定着までを支援します。
            </div>
          </div>
          <Image
            className={styles.titleImage}
            src={futureOfficeImg}
            alt="未来型オフィスのAIネットワーク"
          />
        </div>
        <div className={styles.block}>
          <h3 className={styles.subHeading}>支援内容</h3>
          <div className={styles.offers}>
            {AIOfferItems.map((item, index) => (
              <div
                className={`${styles.row} ${styles[`row-${index}`]}`}
                key={index}
              >
                <div className={styles.rowHead}>
                  <div className={styles.rowIndex}>{item.index}</div>
                  <h4 className={styles.rowHeading}>{item.heading}</h4>
                </div>
                <div className={styles.rowDesc}>
                  <div className={styles.desc}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.block}>
          <h3 className={styles.subHeading}>こんなご要望にお応えします</h3>
          <div className={styles.requests}>
            {AIRequestItems.map((item, index) => (
              <div className={styles.request} key={index}>
                <div className={styles.checkContainer}>
                  <CheckIcon className={styles.check} />
                </div>
                <div className={styles.text}>{item}</div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.route}>
          <Link className={styles.link} href={Page.WORKS}>
            <div className={styles.linkText}>AI導入支援の実績を見る</div>
            <Cursor className={styles.rightCursor} />
          </Link>
        </div>
      </section>

      <section
        className={styles.section}
        aria-labelledby="development"
        id="section2"
      >
        <div className={styles.intro}>
          <div className={styles.introHead}>
            <div className={styles.index}>02 / Development</div>
            <h2 className={styles.introHeading} id="development">
              システム開発
            </h2>
            <div className={styles.lead}>
              生成AIを活用した開発手法で、要件の整理から実装・運用までを一貫して担います。新しいシステムづくりから、他社が作ったシステムの引き継ぎまで対応します。
            </div>
          </div>
          <Image
            className={styles.titleImage}
            src={modernCloudImg}
            alt="モダンなクラウド開発ワークスペース"
          />
        </div>
        <div className={styles.block}>
          <h3 className={styles.subHeading}>支援内容</h3>
          <div className={styles.offers}>
            {systemOfferItems.map((item, index) => (
              <div
                className={`${styles.row} ${styles[`row-${index}`]}`}
                key={index}
              >
                <div className={styles.rowHead}>
                  <div className={styles.rowIndex}>{item.index}</div>
                  <h4 className={styles.rowHeading}>{item.heading}</h4>
                </div>
                <div className={styles.rowDesc}>
                  <div className={styles.desc}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.block}>
          <h3 className={styles.subHeading}>こんなご要望にお応えします</h3>
          <div className={styles.requests}>
            {systemRequestItems.map((item, index) => (
              <div className={styles.request} key={index}>
                <div className={styles.checkContainer}>
                  <CheckIcon className={styles.check} />
                </div>
                <div className={styles.text}>{item}</div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.route}>
          <Link className={styles.link} href={Page.WORKS}>
            <div className={styles.linkText}>システム開発の実績を見る</div>
            <Cursor className={styles.rightCursor} />
          </Link>
        </div>
      </section>

      <section
        className={styles.section}
        aria-labelledby="process"
        id="section3"
      >
        <div className={styles.intro}>
          <div className={styles.introHead}>
            <div className={styles.index}>03 / Process</div>
            <h2 className={styles.introHeading} id="process">
              進め方
            </h2>
            <div className={styles.lead}>
              AI導入支援・システム開発のどちらも、次の流れで進めます。
            </div>
          </div>
        </div>
        <div className={styles.steps}>
          {stepItems.map((item, index) => (
            <React.Fragment key={index}>
              <div className={styles.step}>
                <div className={styles.index}>{item.index}</div>
                <h3 className={styles.rowHeading}>{item.heading}</h3>
                <div className={styles.stepDesc}>{item.desc}</div>
              </div>
              {index !== 3 && (
                <div className={styles.chevronContainer}>
                  <ChevronRightIcon className={styles.chevron} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      <section
        className={styles.section}
        aria-labelledby="products"
        id="section4"
      >
        <div className={styles.intro}>
          <div className={styles.introHead}>
            <div className={styles.index}>04 / Products</div>
            <h2 className={styles.introHeading} id="products">
              自社プロダクト
            </h2>
            <div className={styles.lead}>
              業種や課題に合わせて開発した、AccelHackの自社プロダクトです。詳しい内容や料金は、各サービスのサイトでご覧いただけます。
            </div>
          </div>
        </div>
        <div className={styles.products}>
          {productItems.map((item) => (
            <div className={styles.product} key={item.name}>
              <div className={styles.imgContainer}>
                {item.image.href ? (
                  <Image
                    className={styles.productImage}
                    src={item.image.href}
                    alt={item.image.name}
                  />
                ) : (
                  <AccelHackLogo aria-label="NoImage" className={styles.logo} />
                )}
              </div>
              <div className={styles.content}>
                <div className={styles.contentHead}>
                  <div className={styles.category}>{item.category}</div>
                  <div className={styles.name}>{item.name}</div>
                </div>
                <div className={styles.desc}>{item.desc}</div>
                <div className={styles.productRoute}>
                  <a
                    className={styles.link}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className={styles.linkText}>サービスサイトを見る</div>
                    <Cursor className={styles.diagonalCursor} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-panel">
        <div className={styles.contactPanel}>
          <div className={styles.introHead}>
            <div className={styles.index}>Contact</div>
            <h2 className={styles.introHeading} id="contact-panel">
              プロジェクトの
              <br className="small_media_visible" />
              ご相談
            </h2>
            <div className={styles.lead}>
              課題の整理から設計・開発まで、どの段階からでもご相談いただけます。まずはお気軽にお問い合わせください。
            </div>
          </div>
          <Link className={styles.contactBotton} href={Page.CONTACT}>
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

export default ServiceSections;
