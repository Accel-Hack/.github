import styles from './FractalDiamond.module.css';

const phases = [
  { title: '見つける', label: 'DISCOVER' },
  { title: '深ぼる', label: 'DEFINE' },
  { title: '解を出す', label: 'DEVELOP' },
  { title: '実装する', label: 'DELIVER' },
] as const;

const FractalDiamond: React.FC = () => {
  return (
    <div className={styles.framework}>
      <div className={styles.spaceLabels_up} aria-hidden="true">
        <span>PROBLEM SPACE</span>
        <span>SOLUTION SPACE</span>
      </div>

      <svg
        width="0"
        height="0"
        style={{ position: 'absolute' }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="fractal-diamond-small"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="var(--color-neutral-0)" />
            <stop offset="49.6%" stopColor="var(--color-neutral-0)" />
            <stop offset="50%" stopColor="var(--color-mint-50)" />
            <stop offset="50.5%" stopColor="var(--color-mint-50)" />
            <stop offset="50.9%" stopColor="var(--color-neutral-80)" />
            <stop offset="100%" stopColor="var(--color-neutral-80)" />
          </linearGradient>

          <linearGradient
            id="fractal-diamond-big"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="var(--color-neutral-90)" />
            <stop offset="50%" stopColor="var(--color-neutral-90)" />
            <stop offset="50.1%" stopColor="var(--color-neutral-95)" />
            <stop offset="100%" stopColor="var(--color-neutral-95)" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        viewBox="0 0 468 146"
        role="img"
        className={styles.diamonds}
        aria-label="プロジェクト全体のダブルダイヤモンドと、各工程の中にあるダブルダイヤモンド"
      >
        {[phases.slice(0, 2), phases.slice(2, 4)].map(
          (diamondPhases, diamondIndex) => (
            <g
              className={styles.big_diamond}
              transform={`translate(${diamondIndex * 210}, 0)`}
              key={diamondIndex}
            >
              <polygon
                points="130,0 235,75 130,150 25,75"
                className={styles.background_diamond}
              />

              <polyline
                points="130,0 235,75 130,150 25,75 130,0"
                className={styles.background_diamond_line}
              />

              {diamondPhases.map((phase, Index) => (
                <g
                  key={Index}
                  transform={`translate(${Index * 61}, ${Index * 35 + diamondIndex * 3})`}
                >
                  <polygon
                    points="97.5,65 105.5,73 97.5,81 89.5,73"
                    className={styles.inner_diamond}
                  />
                  <polygon
                    points="113.5,65 121.5,73 113.5,81 105.5,73"
                    className={styles.inner_diamond}
                  />
                </g>
              ))}
            </g>
          ),
        )}

        <g className={styles.diamond_contents} transform="translate(0, -47)">
          {[phases.slice(0, 2), phases.slice(2, 4)].map(
            (diamondPhases, diamondIndex) => (
              <g
                className={styles.big_diamond_contents}
                key={diamondIndex}
                transform={`translate(${diamondIndex * 209}, 0)`}
              >
                {diamondPhases.map((phase, Index) => (
                  <text
                    className={`${styles.diamond_contents} ${styles[`diamond_contents_${phase.label}`]}`}
                    key={Index}
                    transform={`translate(${Index * 63}, ${Index * 36})`}
                    textAnchor="middle"
                  >
                    <tspan x="104" y="92" className={styles.contents_title}>
                      {phase.title}
                    </tspan>
                    <tspan x="104" dy="16" className={styles.contents_label}>
                      {phase.label}
                    </tspan>
                  </text>
                ))}
              </g>
            ),
          )}
        </g>
      </svg>

      <svg
        viewBox="0 0 311 267"
        role="img"
        className={styles.small_media_diamonds}
        aria-label="プロジェクト全体のダブルダイヤモンドと、各工程の中にあるダブルダイヤモンド（SP版）"
      >
        {[phases.slice(0, 2), phases.slice(2, 4)].map(
          (diamondPhases, diamondIndex) => (
            <g
              className={styles.big_diamond}
              transform={`translate(${diamondIndex * 139}, 0)`}
              key={diamondIndex}
            >
              <polygon
                points="69.5,0 139,75 69.5,150 0,75 "
                className={styles.background_diamond}
              />

              <polyline
                points="69.5,0 139,75 69.5,150 0,75 69.5,0"
                className={styles.background_diamond_line}
              />

              {diamondPhases.map((phase, Index) => (
                <g
                  key={Index}
                  transform={`translate(${Index * 16}, ${Index * 59})`}
                >
                  <polygon
                    points="61.5,59 69.5,67 61.5,75 53.5,67"
                    className={styles.inner_diamond}
                  />
                  <polygon
                    points="77.5,59 85.5,67 77.5,75 69.5,67"
                    className={styles.inner_diamond}
                  />
                </g>
              ))}
            </g>
          ),
        )}

        <g className={styles.diamond_contents} transform="translate(0, -47)">
          {[phases.slice(0, 2), phases.slice(2, 4)].map(
            (diamondPhases, diamondIndex) => (
              <g
                className={styles.big_diamond_contents}
                key={diamondIndex}
                transform={`translate(${diamondIndex * 134}, 0)`}
              >
                {diamondPhases.map((phase, Index) => (
                  <text
                    className={`${styles.diamond_contents} ${styles[`diamond_contents_${phase.label}`]}`}
                    key={Index}
                    transform={`translate(${Index * 22}, ${Index * 54})`}
                    textAnchor="middle"
                  >
                    <tspan x="68" y="88" className={styles.contents_title}>
                      {phase.title}
                    </tspan>
                    <tspan x="68" dy="16" className={styles.contents_label}>
                      {phase.label}
                    </tspan>
                  </text>
                ))}
              </g>
            ),
          )}
        </g>
      </svg>

      <div className={styles.spaceLabels_bottom} aria-hidden="true">
        <span>PROJECT / MACRO</span>
        <span>PHASE / FRACTAL DIAMOND</span>
      </div>

      <div className={styles.caption}>
        AccelHackの課題解決フレームワーク「フラクタルダイヤモンド」。
        <br className="small_media_hidden" />
        「見つける・深ぼる」で課題を定め、「解を出す・実装する」で形にします。
      </div>
    </div>
  );
};

export default FractalDiamond;
