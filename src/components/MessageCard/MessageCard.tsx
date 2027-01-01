import type { IconType } from 'react-icons'
import { MdClose, MdError, MdVerifiedUser } from 'react-icons/md'
import { IconButton } from '../IconButton/IconButton'
import { cx } from '../shared/cx'
import type { ForcedState, Tone } from '../shared/types'
import styles from './MessageCard.module.css'

/* The error card has no icon in the reference. Its title is plain text. */
const icons: Record<Tone, IconType | null> = {
  success: MdVerifiedUser,
  warning: MdError,
  error: null,
}

export interface MessageCardProps extends ForcedState {
  tone: Tone
  title: string
  body: string
  /** Shows a close button in the corner. */
  dismiss?: { label: string; onClick: () => void }
}

export function MessageCard({
  tone,
  title,
  body,
  dismiss,
  'data-state': state,
}: MessageCardProps) {
  const Icon = icons[tone]
  return (
    <div className={cx(styles.card, styles[tone], dismiss && styles.dismissible)}>
      <h3 className={styles.title}>
        {Icon && <Icon className={styles.icon} aria-hidden="true" />}
        <span>{title}</span>
      </h3>
      <p className={styles.body}>{body}</p>
      {dismiss && (
        <IconButton
          icon={MdClose}
          size="small"
          label={dismiss.label}
          onClick={dismiss.onClick}
          className={styles.close}
          data-state={state}
        />
      )}
    </div>
  )
}
