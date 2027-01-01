import type { ReactNode, Ref } from 'react'
import type { IconType } from 'react-icons'
import { MdCheck, MdClose, MdPriorityHigh } from 'react-icons/md'
import { cx } from '../shared/cx'
import type { ForcedState, Tone } from '../shared/types'
import styles from './BottomSheet.module.css'

const icons: Record<Tone, IconType> = {
  success: MdCheck,
  warning: MdPriorityHigh,
  error: MdClose,
}

export interface BottomSheetPanelProps extends ForcedState {
  title: string
  body: string
  tone?: Tone
  /** Name of the grab handle, which also closes the sheet. */
  closeLabel: string
  onClose?: () => void
  /** Shown between the title and the text, for example an AmountSum. */
  extra?: ReactNode
  /** Buttons, most important first. */
  children: ReactNode
  titleId?: string
  bodyId?: string
  titleRef?: Ref<HTMLHeadingElement>
}

/** The look of the sheet, without any dialog behaviour. */
export function BottomSheetPanel({
  title,
  body,
  tone = 'warning',
  closeLabel,
  onClose,
  extra,
  children,
  titleId,
  bodyId,
  titleRef,
  'data-state': state,
}: BottomSheetPanelProps) {
  const Icon = icons[tone]
  return (
    <div className={styles.panel}>
      <button
        type="button"
        className={styles.handle}
        aria-label={closeLabel}
        onClick={onClose}
        data-state={state}
      >
        <span />
      </button>
      <span className={cx(styles.halo, styles[tone])} aria-hidden="true">
        <Icon />
      </span>
      <h2 id={titleId} ref={titleRef} tabIndex={-1} className={styles.title}>
        {title}
      </h2>
      {extra && <div className={styles.extra}>{extra}</div>}
      <p id={bodyId} className={styles.body}>
        {body}
      </p>
      <div className={styles.actions}>{children}</div>
    </div>
  )
}
