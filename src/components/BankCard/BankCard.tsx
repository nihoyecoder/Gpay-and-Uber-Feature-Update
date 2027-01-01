import type { ReactNode } from 'react'
import { Avatar } from '../Avatar/Avatar'
import type { ForcedState } from '../shared/types'
import { Disclosure } from './Disclosure'
import styles from './BankCard.module.css'

export interface BankCardProps extends ForcedState {
  /** For example "Bank ••••2020". */
  title: string
  /** Spoken instead of the dots, for example "Bank account ending 2020". */
  spokenTitle?: string
  initials: string
  defaultOpen?: boolean
  onToggle?: (open: boolean) => void
  /** Usually a Timeline. Leave out to show only the bank, with nothing to open. */
  children?: ReactNode
  /** A second row at the bottom, closed at first. Transaction IDs go here. */
  details?: { title: string; content: ReactNode }
}

export function BankCard({ initials, children, details, ...row }: BankCardProps) {
  return (
    <div className={styles.card}>
      <Disclosure
        {...row}
        headingLevel={3}
        leading={<Avatar initials={initials} size="xs" />}
      >
        {children && (
          <>
            <div className={styles.section}>{children}</div>
            {details && (
              <div className={styles.details}>
                <Disclosure title={details.title} headingLevel={4}>
                  <div className={styles.section}>{details.content}</div>
                </Disclosure>
              </div>
            )}
          </>
        )}
      </Disclosure>
    </div>
  )
}
