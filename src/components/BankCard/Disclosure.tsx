import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { MdExpandMore } from 'react-icons/md'
import type { ForcedState } from '../shared/types'
import styles from './Disclosure.module.css'

export interface DisclosureProps extends ForcedState {
  title: string
  /** Spoken instead of the title when it has dots or symbols. */
  spokenTitle?: string
  /** Drawn in front of the title. */
  leading?: ReactNode
  headingLevel: 3 | 4
  defaultOpen?: boolean
  onToggle?: (open: boolean) => void
  /** Without children the row is plain text, and there is nothing to open. */
  children?: ReactNode
}

/** A row that opens and closes the content under it. Part of BankCard. */
export function Disclosure({
  title,
  spokenTitle,
  leading,
  headingLevel,
  defaultOpen = false,
  onToggle,
  children,
  'data-state': state,
}: DisclosureProps) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()
  const Heading = `h${headingLevel}` as const
  const expandable = Boolean(children)
  const shown = expandable && open

  const label = (
    <>
      {leading}
      {spokenTitle && <span className="sr-only">{spokenTitle}</span>}
      <span className={styles.title} aria-hidden={spokenTitle ? true : undefined}>
        {title}
      </span>
    </>
  )

  function toggle() {
    setOpen(!open)
    onToggle?.(!open)
  }

  return (
    <div data-open={shown}>
      <Heading className={styles.heading}>
        {expandable ? (
          <button
            type="button"
            className={styles.row}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={toggle}
            data-state={state}
          >
            {label}
            <MdExpandMore className={styles.chevron} aria-hidden="true" />
          </button>
        ) : (
          <span className={styles.row}>{label}</span>
        )}
      </Heading>
      {/* "inert" keeps the closed content out of keyboard and screen reader reach. */}
      <div id={panelId} className={styles.panel} inert={!shown}>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  )
}
