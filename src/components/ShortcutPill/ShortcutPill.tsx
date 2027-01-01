import type { ButtonHTMLAttributes } from 'react'
import type { IconType } from 'react-icons'
import { cx } from '../shared/cx'
import type { ForcedState } from '../shared/types'
import styles from './ShortcutPill.module.css'

export interface ShortcutPillProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'value'>,
    ForcedState {
  icon: IconType
  label: string
  value: string
  /** attention: shows the value in the error text colour. */
  valueTone?: 'default' | 'attention'
}

export function ShortcutPill({
  icon: Icon,
  label,
  value,
  valueTone = 'default',
  type = 'button',
  ...rest
}: ShortcutPillProps) {
  return (
    <button type={type} className={styles.pill} {...rest}>
      <span className={styles.halo}>
        <Icon aria-hidden="true" />
      </span>
      <span className={styles.text}>
        <span className={styles.label}>{label}</span>
        <span className={cx(styles.value, valueTone === 'attention' && styles.attention)}>
          {value}
        </span>
      </span>
    </button>
  )
}
