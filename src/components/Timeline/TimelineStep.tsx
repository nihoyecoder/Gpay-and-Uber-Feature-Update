import type { IconType } from 'react-icons'
import { MdCancel, MdCheckCircle, MdWatchLater } from 'react-icons/md'
import { cx } from '../shared/cx'
import styles from './Timeline.module.css'

/** current: the latest good news. waiting: still open, no answer yet. */
export type TimelineState = 'done' | 'current' | 'waiting' | 'upcoming' | 'failed'

/* Done and upcoming are plain dots in the reference. */
const icons: Partial<Record<TimelineState, IconType>> = {
  current: MdCheckCircle,
  waiting: MdWatchLater,
  failed: MdCancel,
}

export interface TimelineStepProps {
  state: TimelineState
  title: string
  /** Time or expected date. */
  meta: string
  /** The state in words for screen readers, for example "Done". */
  stateLabel: string
}

export function TimelineStep({ state, title, meta, stateLabel }: TimelineStepProps) {
  const Icon = icons[state]
  return (
    <li
      className={cx(styles.step, styles[state])}
      aria-current={state === 'current' || state === 'waiting' ? 'step' : undefined}
    >
      <span className={styles.marker} aria-hidden="true">
        {Icon ? <Icon className={styles.icon} /> : <span className={styles.dot} />}
      </span>
      <div className={styles.text}>
        <p className={styles.title}>
          <span className="sr-only">{`${stateLabel}: `}</span>
          {title}
        </p>
        <p className={styles.meta}>{meta}</p>
      </div>
    </li>
  )
}
