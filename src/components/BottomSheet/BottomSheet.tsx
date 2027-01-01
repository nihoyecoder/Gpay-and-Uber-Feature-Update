import { use, useEffect, useEffectEvent, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PhoneContext } from '../PhoneFrame/PhoneContext'
import { cx } from '../shared/cx'
import { BottomSheetPanel } from './BottomSheetPanel'
import type { BottomSheetPanelProps } from './BottomSheetPanel'
import styles from './BottomSheet.module.css'

const FOCUSABLE = 'button:not(:disabled), a[href], input:not(:disabled), [tabindex="0"]'

export interface BottomSheetProps
  extends Omit<BottomSheetPanelProps, 'titleId' | 'bodyId' | 'titleRef' | 'onClose'> {
  open: boolean
  onClose: () => void
}

/**
 * Closes with Escape, the grab handle, or a tap outside.
 * Focus moves to the title, stays inside, then returns to where it was.
 * Inside a PhoneFrame it only blocks the phone, not the page around it.
 */
export function BottomSheet({ open, onClose, ...content }: BottomSheetProps) {
  const phone = use(PhoneContext)
  const sheetRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const titleId = useId()
  const bodyId = useId()
  const close = useEffectEvent(onClose)

  /* Stays on the page while the closing animation plays. */
  const [mounted, setMounted] = useState(open)
  if (open && !mounted) setMounted(true)

  const ready = phone ? phone.overlay !== null : true
  const blocked = phone?.overlay?.parentElement ?? undefined
  const setScreenInert = phone?.setScreenInert

  useEffect(() => {
    if (!open || !ready) return
    const area = blocked ?? document
    const returnTo = document.activeElement
    setScreenInert?.(true)
    titleRef.current?.focus({ preventScroll: true })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (event.key !== 'Tab' || !sheetRef.current) return
      const items = [...sheetRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
      const first = items[0]
      const last = items.at(-1)
      const active = document.activeElement
      if (event.shiftKey && (active === first || active === titleRef.current)) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first?.focus()
      }
    }

    /* Catches focus that lands behind the sheet in any other way. */
    function onFocusIn(event: Event) {
      if (!sheetRef.current?.contains(event.target as Node)) titleRef.current?.focus()
    }

    const sheet = sheetRef.current
    document.addEventListener('keydown', onKeyDown)
    area.addEventListener('focusin', onFocusIn)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      area.removeEventListener('focusin', onFocusIn)
      setScreenInert?.(false)
      /* Someone who already moved on, for example to a control outside the phone, stays there. */
      const active = document.activeElement
      const movedOn = active && active !== document.body && !sheet?.contains(active)
      if (!movedOn && returnTo instanceof HTMLElement) returnTo.focus({ preventScroll: true })
    }
  }, [open, ready, blocked, setScreenInert])

  if (!mounted || !ready) return null

  const sheet = (
    <div
      className={cx(styles.layer, !phone && styles.standalone)}
      data-closing={!open}
      inert={!open}
    >
      <div className={styles.scrim} onClick={onClose} />
      <div
        ref={sheetRef}
        className={styles.sheet}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={bodyId}
        onAnimationEnd={(event) => {
          if (!open && event.target === event.currentTarget) setMounted(false)
        }}
      >
        <BottomSheetPanel
          {...content}
          onClose={onClose}
          titleId={titleId}
          bodyId={bodyId}
          titleRef={titleRef}
        />
      </div>
    </div>
  )

  return phone?.overlay ? createPortal(sheet, phone.overlay) : sheet
}
