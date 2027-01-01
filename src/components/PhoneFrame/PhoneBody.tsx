import { useId } from 'react'
import styles from './PhoneFrame.module.css'

/**
 * The black body of an iPhone 18 Pro from the front. One unit is one point.
 * The real body is 71.9 × 150.0 mm, which is 434 × 906 points at screen scale.
 */
export function PhoneBody() {
  const band = useId()
  return (
    <svg className={styles.body} viewBox="0 0 434 906" aria-hidden="true">
      <defs>
        <linearGradient id={band}>
          <stop offset="0" className={styles.bandLight} />
          <stop offset="0.02" className={styles.band} />
          <stop offset="0.98" className={styles.band} />
          <stop offset="1" className={styles.bandLight} />
        </linearGradient>
      </defs>
      <g className={styles.keys}>
        {/* Action button, volume up, volume down */}
        <rect x="-3" y="122" width="8" height="34" rx="2" />
        <rect x="-3" y="184" width="8" height="64" rx="2" />
        <rect x="-3" y="266" width="8" height="64" rx="2" />
        {/* Side button */}
        <rect x="429" y="206" width="8" height="104" rx="2" />
      </g>
      <rect width="434" height="906" rx="78" fill={`url(#${band})`} />
      <rect x="4" y="4" width="426" height="898" rx="74" className={styles.glass} />
    </svg>
  )
}
