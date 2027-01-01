import type { ReactNode } from 'react'
import styles from './Preview.module.css'

/** One component with all of its states. */
export function Specimen({
  name,
  note,
  wide,
  children,
}: {
  name: string
  note?: string
  /** Items as wide as a phone screen, instead of small ones side by side. */
  wide?: boolean
  children: ReactNode
}) {
  return (
    <article id={name} className={styles.specimen}>
      <h3>{name}</h3>
      {note && <p className={styles.note}>{note}</p>}
      <div className={wide ? styles.wideStates : styles.states}>{children}</div>
    </article>
  )
}

/** A single state with its caption. */
export function State({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className={styles.state}>
      <p className={styles.stateName}>{name}</p>
      {children}
    </div>
  )
}
