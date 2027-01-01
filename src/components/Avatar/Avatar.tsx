import { cx } from '../shared/cx'
import styles from './Avatar.module.css'

export type AvatarTone = 'violet' | 'red' | 'green' | 'indigo' | 'neutral'

export interface AvatarProps {
  /** One or two letters. Photos are never used. */
  initials: string
  tone?: AvatarTone
  /** xs: bank card. sm: profile. md: people. lg: receipt. */
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** Add only when no name is written next to the avatar. */
  label?: string
}

export function Avatar({ initials, tone = 'neutral', size = 'md', label }: AvatarProps) {
  return (
    <span
      className={cx(styles.avatar, styles[tone], styles[size])}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      {initials}
    </span>
  )
}
