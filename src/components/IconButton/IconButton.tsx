import type { ButtonHTMLAttributes } from 'react'
import type { IconType } from 'react-icons'
import { cx } from '../shared/cx'
import type { ForcedState } from '../shared/types'
import styles from './IconButton.module.css'

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'>,
    ForcedState {
  icon: IconType
  /** Read out by screen readers. Say what the button does. */
  label: string
  size?: 'small' | 'large'
}

export function IconButton({
  icon: Icon,
  label,
  size = 'large',
  className,
  type = 'button',
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={cx(styles.button, styles[size], className)}
      {...rest}
    >
      <Icon aria-hidden="true" />
    </button>
  )
}
