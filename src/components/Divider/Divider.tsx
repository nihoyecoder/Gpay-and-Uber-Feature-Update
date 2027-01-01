import { cx } from '../shared/cx'
import styles from './Divider.module.css'

export interface DividerProps {
  /** full: edge to edge. short: the centred line in the receipt header. */
  length?: 'full' | 'short'
}

export function Divider({ length = 'full' }: DividerProps) {
  return <hr className={cx(styles.divider, styles[length])} />
}
