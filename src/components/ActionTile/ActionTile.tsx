import type { ButtonHTMLAttributes } from 'react'
import type { IconType } from 'react-icons'
import type { ForcedState } from '../shared/types'
import styles from './ActionTile.module.css'

export interface ActionTileProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>,
    ForcedState {
  icon: IconType
  label: string
}

export function ActionTile({ icon: Icon, label, type = 'button', ...rest }: ActionTileProps) {
  return (
    <button type={type} className={styles.action} {...rest}>
      <span className={styles.tile}>
        <Icon aria-hidden="true" />
      </span>
      <span className={styles.label}>{label}</span>
    </button>
  )
}
