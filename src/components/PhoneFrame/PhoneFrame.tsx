import { useCallback, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { MdTune } from 'react-icons/md'
import { StatusBar } from '../StatusBar/StatusBar'
import type { StatusBarProps } from '../StatusBar/StatusBar'
import { cx } from '../shared/cx'
import { PhoneBody } from './PhoneBody'
import { PhoneContext } from './PhoneContext'
import styles from './PhoneFrame.module.css'

export interface PhoneFrameProps {
  /** Time in the status bar, for example "6:42". */
  time: string
  /** Signal in the status bar. */
  signal?: StatusBarProps['signal']
  /** Small tag that marks this as a concept. It is always shown. */
  tag?: string
  /** Turns the tag into a button with an icon. */
  onTagClick?: () => void
  /** tint: the pale blue that fades to white at the top of the home screen. */
  background?: 'plain' | 'tint'
  /** Usually one Screen. */
  children: ReactNode
}

/** An iPhone 18 Pro. On a real phone the frame goes away and the app fills the screen. */
export function PhoneFrame({
  time,
  signal,
  tag = 'Concept demo',
  onTagClick,
  background = 'plain',
  children,
}: PhoneFrameProps) {
  const [overlay, setOverlay] = useState<HTMLElement | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  /* Set on the element straight away, so focus can return in the same moment. */
  const setScreenInert = useCallback((inert: boolean) => {
    if (contentRef.current) contentRef.current.inert = inert
  }, [])

  const context = useMemo(() => ({ overlay, setScreenInert }), [overlay, setScreenInert])

  return (
    <PhoneContext value={context}>
      <div className={styles.device}>
        <PhoneBody />
        <div className={cx(styles.screen, styles[background])}>
          <div className={styles.status}>
            <StatusBar time={time} signal={signal} />
          </div>
          <div ref={contentRef} className={styles.content}>
            {children}
          </div>
          <div ref={setOverlay} />
          {onTagClick ? (
            <button type="button" className={cx(styles.tag, styles.tagButton)} onClick={onTagClick}>
              <MdTune aria-hidden="true" />
              {tag}
            </button>
          ) : (
            <span className={styles.tag}>{tag}</span>
          )}
          <span className={styles.island} aria-hidden="true" />
          <span className={styles.indicator} aria-hidden="true" />
        </div>
      </div>
    </PhoneContext>
  )
}
