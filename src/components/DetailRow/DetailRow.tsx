import type { ReactNode } from 'react'
import styles from './DetailRow.module.css'

export interface DetailRowProps {
  label: string
  value: string
  /** Spoken instead of the value when it has dots or symbols. */
  spokenValue?: string
}

/** One label with its value. Always place it inside a DetailList. */
export function DetailRow({ label, value, spokenValue }: DetailRowProps) {
  return (
    <div>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>
        {spokenValue ? (
          <>
            <span className="sr-only">{spokenValue}</span>
            <span aria-hidden="true">{value}</span>
          </>
        ) : (
          value
        )}
      </dd>
    </div>
  )
}

/** Groups DetailRow items, so screen readers announce them as one list. */
export function DetailList({ children }: { children: ReactNode }) {
  return <dl className={styles.list}>{children}</dl>
}
