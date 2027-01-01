import type { IconType } from 'react-icons'
import { Appear } from '../Appear/Appear'
import styles from './IconHeader.module.css'

export interface IconHeaderProps {
  icon: IconType
  title: string
  body: string
}

/** The top of a screen that has no payment to show yet. The icon stays when the text changes. */
export function IconHeader({ icon: Icon, title, body }: IconHeaderProps) {
  return (
    <div className={styles.header}>
      <span className={styles.halo} aria-hidden="true">
        <Icon />
      </span>
      <Appear id={title}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.body}>{body}</p>
      </Appear>
    </div>
  )
}
