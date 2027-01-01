import type { IconType } from 'react-icons'
import { MdCheckCircle, MdError, MdPending, MdWatchLater } from 'react-icons/md'
import { cx } from '../shared/cx'
import type { Tone } from '../shared/types'
import styles from './StatusLabel.module.css'

/** neutral: something is happening and there is no result yet. */
export type StatusTone = Tone | 'neutral'

const icons: Record<StatusTone, IconType> = {
  neutral: MdPending,
  success: MdCheckCircle,
  warning: MdWatchLater,
  error: MdError,
}

export interface StatusLabelProps {
  tone: StatusTone
  label: string
}

export function StatusLabel({ tone, label }: StatusLabelProps) {
  const Icon = icons[tone]
  return (
    <span className={cx(styles.status, styles[tone])}>
      <Icon className={styles.icon} aria-hidden="true" />
      {label}
    </span>
  )
}
