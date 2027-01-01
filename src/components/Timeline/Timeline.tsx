import type { ReactNode } from 'react'
import styles from './Timeline.module.css'

export interface TimelineProps {
  /** Read out by screen readers, for example "Payment progress". */
  label: string
  /** TimelineStep items, oldest first. */
  children: ReactNode
}

export function Timeline({ label, children }: TimelineProps) {
  return (
    <ol className={styles.timeline} aria-label={label}>
      {children}
    </ol>
  )
}
