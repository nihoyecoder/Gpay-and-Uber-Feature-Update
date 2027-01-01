import { useId } from 'react'
import type { IconType } from 'react-icons'
import { MdChevronRight, MdNotificationsActive, MdWatchLater } from 'react-icons/md'
import { Button } from '../Button/Button'
import { cx } from '../shared/cx'
import type { ForcedState } from '../shared/types'
import styles from './AlertBanner.module.css'

interface BannerText extends ForcedState {
  title: string
  body: string
  icon?: IconType
}

interface BannerWithButton extends BannerText {
  /** Leave out to show the banner without a button. */
  action?: {
    label: string
    onClick?: () => void
    disabled?: boolean
    icon?: IconType
  }
  onClick?: never
}

interface TappableBanner extends BannerText {
  /** Turns the whole banner into one button, with an arrow at the end. */
  onClick: () => void
  action?: never
}

export type AlertBannerProps = BannerWithButton | TappableBanner

export function AlertBanner({
  title,
  body,
  icon: Icon = MdWatchLater,
  action,
  onClick,
  'data-state': state,
}: AlertBannerProps) {
  const titleId = useId()

  if (onClick) {
    return (
      <button
        type="button"
        className={cx(styles.banner, styles.tappable)}
        onClick={onClick}
        data-state={state}
      >
        <span className={styles.halo} aria-hidden="true">
          <Icon />
        </span>
        <span className={styles.content}>
          <span className={styles.title}>{title}</span>
          <span className={styles.body}>{body}</span>
        </span>
        <MdChevronRight className={styles.arrow} aria-hidden="true" />
      </button>
    )
  }

  return (
    <section className={styles.banner} aria-labelledby={titleId}>
      <span className={styles.halo} aria-hidden="true">
        <Icon />
      </span>
      <div className={styles.content}>
        <p id={titleId} className={styles.title}>
          {title}
        </p>
        <p className={styles.body}>{body}</p>
        {action && (
          <Button
            variant="pill"
            className={styles.action}
            label={action.label}
            icon={action.icon ?? MdNotificationsActive}
            onClick={action.onClick}
            disabled={action.disabled}
            data-state={state}
          />
        )}
      </div>
    </section>
  )
}
