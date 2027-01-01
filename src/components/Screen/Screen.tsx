import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import styles from './Screen.module.css'

export interface ScreenProps {
  /** The row under the status bar. Its middle belongs to the Concept demo tag. */
  top?: ReactNode
  /** Buttons that stay in view while the rest scrolls, most important first. */
  footer?: ReactNode
  /** When this changes, the content is new and scrolls back to the top. */
  contentId?: string
  children: ReactNode
}

/** One app screen. Its content stays clear of the Dynamic Island and home indicator. */
export function Screen({ top, footer, contentId, children }: ScreenProps) {
  const bodyRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0
  }, [contentId])

  return (
    <div className={styles.screen}>
      <div className={styles.top}>{top}</div>
      <div ref={bodyRef} className={styles.body}>{children}</div>
      <div className={styles.bottom}>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  )
}
