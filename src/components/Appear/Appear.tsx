import type { ReactNode } from 'react'
import styles from './Appear.module.css'

export interface AppearProps {
  /** Changes when the content changes, so only new content fades in. */
  id?: string
  children: ReactNode
}

/** Makes room for new content and fades it in, so it is clear what changed. */
export function Appear({ id, children }: AppearProps) {
  return (
    <div className={styles.unfold}>
      <div key={id} className={styles.fade}>
        {children}
      </div>
    </div>
  )
}
