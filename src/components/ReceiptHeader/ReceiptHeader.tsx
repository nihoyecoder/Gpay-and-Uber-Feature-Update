import { Appear } from '../Appear/Appear'
import { Avatar } from '../Avatar/Avatar'
import type { AvatarTone } from '../Avatar/Avatar'
import { Divider } from '../Divider/Divider'
import { StatusLabel } from '../StatusLabel/StatusLabel'
import type { StatusTone } from '../StatusLabel/StatusLabel'
import styles from './ReceiptHeader.module.css'

export interface ReceiptHeaderProps {
  title: string
  subtitle: string
  initials: string
  avatarTone?: AvatarTone
  currency: string
  /** Already formatted, for example "480" or "10,000". */
  amount: string
  /** Leave out both before the payment starts. */
  status?: { tone: StatusTone; label: string }
  dateTime?: string
}

export function ReceiptHeader({
  title,
  subtitle,
  initials,
  avatarTone,
  currency,
  amount,
  status,
  dateTime,
}: ReceiptHeaderProps) {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.subtitle}>{subtitle}</p>
      <div className={styles.avatar}>
        <Avatar initials={initials} tone={avatarTone} size="lg" />
      </div>
      <p className={styles.amount}>
        {/* Read as one piece, so it is not split into "rupee" and "480". */}
        <span className="sr-only">{`${currency}${amount}`}</span>
        <span className={styles.currency} aria-hidden="true">
          {currency}
        </span>
        <span aria-hidden="true">{amount}</span>
      </p>
      {status && (
        <Appear id={status.label}>
          <p className={styles.status}>
            <StatusLabel tone={status.tone} label={status.label} />
          </p>
          <Divider length="short" />
          <p className={styles.date}>{dateTime}</p>
        </Appear>
      )}
    </div>
  )
}
