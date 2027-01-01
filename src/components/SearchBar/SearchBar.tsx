import type { InputHTMLAttributes } from 'react'
import { MdSearch } from 'react-icons/md'
import type { ForcedState } from '../shared/types'
import styles from './SearchBar.module.css'

export interface SearchBarProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'>,
    ForcedState {
  /** Read out by screen readers. */
  label: string
  placeholder: string
}

export function SearchBar({ label, 'data-state': state, ...rest }: SearchBarProps) {
  return (
    <label className={styles.bar} data-state={state}>
      <MdSearch className={styles.icon} aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <input type="search" className={styles.input} {...rest} />
    </label>
  )
}
