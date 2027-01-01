import { Fragment } from 'react'
import styles from './AmountSum.module.css'

export interface AmountSumProps {
  /** The amounts to add up, already formatted, each with a short label. */
  parts: Array<{ amount: string; label: string }>
  total: { amount: string; label: string }
  /** The whole sum in words, for screen readers. */
  spoken: string
}

/** A small sum, such as ₹480 + ₹480 = ₹960. */
export function AmountSum({ parts, total, spoken }: AmountSumProps) {
  return (
    <div className={styles.sum}>
      <p className="sr-only">{spoken}</p>
      {parts.map((part, index) => (
        <Fragment key={part.label}>
          {index > 0 && <Sign>+</Sign>}
          <Amount {...part} />
        </Fragment>
      ))}
      <Sign>=</Sign>
      <Amount {...total} strong />
    </div>
  )
}

function Amount({ amount, label, strong }: { amount: string; label: string; strong?: boolean }) {
  return (
    <div className={styles.part} aria-hidden="true">
      <span className={strong ? styles.total : styles.amount}>{amount}</span>
      <span className={styles.label}>{label}</span>
    </div>
  )
}

function Sign({ children }: { children: string }) {
  return (
    <span className={styles.sign} aria-hidden="true">
      {children}
    </span>
  )
}
