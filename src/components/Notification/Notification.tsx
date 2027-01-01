import type { IconType } from 'react-icons'
import type { ForcedState } from '../shared/types'
import styles from './Notification.module.css'

export interface NotificationProps extends ForcedState {
  icon: IconType
  title: string
  body: string
  /** When it arrived, for example "Thu, 31 Dec, 10:05 am". */
  time: string
  onClick?: () => void
}

/** A message that slides in at the top. Place it inside something positioned. */
export function Notification({
  icon: Icon,
  title,
  body,
  time,
  onClick,
  'data-state': state,
}: NotificationProps) {
  return (
    <button type="button" className={styles.notification} onClick={onClick} data-state={state}>
      <span className={styles.halo} aria-hidden="true">
        <Icon />
      </span>
      <span className={styles.text}>
        <span className={styles.top}>
          <span className={styles.title}>{title}</span>
          <span className={styles.time}>{time}</span>
        </span>
        <span className={styles.body}>{body}</span>
      </span>
    </button>
  )
}
