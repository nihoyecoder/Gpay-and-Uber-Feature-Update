import { contrast, readToken } from './contrast'
import {
  colourGroups,
  fills,
  motions,
  otherTokens,
  radii,
  shadows,
  spaces,
  textStyles,
} from './tokenList'
import type { ColourToken } from './tokenList'
import styles from './Preview.module.css'

function Swatch({ name, use, on }: ColourToken) {
  const value = readToken(name)
  return (
    <li className={styles.swatch}>
      <span className={styles.chip} style={{ background: `var(${name})` }} />
      <div>
        <p className={styles.tokenName}>{name.replace('--color-', '')}</p>
        <p className={styles.note}>{use}</p>
        <p className={styles.note}>
          {value}
          {on && ` · ${contrast(value, readToken(on)).toFixed(1)}:1 on ${on.replace('--color-', '')}`}
        </p>
      </div>
    </li>
  )
}

export function Tokens() {
  return (
    <>
      <section id="colour" className={styles.section}>
        <h2>Colour</h2>
        {colourGroups.map((group) => (
          <div key={group.title} className={styles.group}>
            <h3>{group.title}</h3>
            <ul className={styles.swatches}>
              {group.tokens.map((token) => (
                <Swatch key={token.name} {...token} />
              ))}
            </ul>
          </div>
        ))}
        <div className={styles.group}>
          <h3>Fills</h3>
          <ul className={styles.swatches}>
            {fills.map(({ name, use }) => (
              <li key={name} className={styles.swatch}>
                <span className={styles.chip} style={{ background: `var(${name})` }} />
                <div>
                  <p className={styles.tokenName}>{name.replace('--', '')}</p>
                  <p className={styles.note}>{use}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="type" className={styles.section}>
        <h2>Type</h2>
        <ul className={styles.typeList}>
          {textStyles.map(({ name, size, sample }) => (
            <li key={name}>
              <div>
                <p className={styles.tokenName}>{name.replace('--', '')}</p>
                <p className={styles.note}>{size}</p>
              </div>
              <p style={{ font: `var(${name})` }}>{sample}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="space" className={styles.section}>
        <h2>Spacing, corners, shadows, motion</h2>
        <div className={styles.group}>
          <h3>Spacing</h3>
          <ul className={styles.spaces}>
            {spaces.map(({ name, size }) => (
              <li key={name}>
                <span className={styles.tokenName}>{name.replace('--', '')}</span>
                <span className={styles.note}>{size}</span>
                <span className={styles.spaceBar} style={{ width: `var(${name})` }} />
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.group}>
          <h3>Corners</h3>
          <ul className={styles.samples}>
            {radii.map(({ name, use }) => (
              <li key={name}>
                <span className={styles.radiusBox} style={{ borderRadius: `var(${name})` }} />
                <p className={styles.tokenName}>{name.replace('--', '')}</p>
                <p className={styles.note}>{use}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.group}>
          <h3>Shadows</h3>
          <ul className={styles.samples}>
            {shadows.map(({ name, use }) => (
              <li key={name}>
                <span className={styles.shadowBox} style={{ boxShadow: `var(${name})` }} />
                <p className={styles.tokenName}>{name.replace('--', '')}</p>
                <p className={styles.note}>{use}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.group}>
          <h3>Motion</h3>
          <p className={styles.note}>All durations drop to 1 ms when reduced motion is on.</p>
          <ul className={styles.samples}>
            {motions.map(({ name, use }) => (
              <li key={name}>
                <p className={styles.tokenName}>{name.replace('--', '')}</p>
                <p className={styles.note}>{use}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.group}>
          <h3>Sizes and the rest</h3>
          <ul className={styles.swatches}>
            {otherTokens.map(({ name, use }) => (
              <li key={name}>
                <p className={styles.tokenName}>{name.replace('--', '')}</p>
                <p className={styles.note}>{readToken(name)}</p>
                <p className={styles.note}>{use}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
