import type { ButtonHTMLAttributes } from 'react'
import type { IconType } from 'react-icons'
import { cx } from '../shared/cx'
import type { ForcedState } from '../shared/types'
import styles from './Button.module.css'

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>,
    ForcedState {
  label: string
  /** filled: main action. outlined: second action. text: quiet action. pill: small dark button. */
  variant?: 'filled' | 'outlined' | 'text' | 'pill'
  icon?: IconType
}

export function Button({
  label,
  variant = 'filled',
  icon: Icon,
  className,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={cx(styles.button, styles[variant], className)} {...rest}>
      {Icon && <Icon className={styles.icon} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  )
}
