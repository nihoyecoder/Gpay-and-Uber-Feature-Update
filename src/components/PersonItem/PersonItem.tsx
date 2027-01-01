import type { ButtonHTMLAttributes } from 'react'
import { MdExpandMore } from 'react-icons/md'
import { Avatar } from '../Avatar/Avatar'
import type { AvatarTone } from '../Avatar/Avatar'
import type { ForcedState } from '../shared/types'
import styles from './PersonItem.module.css'

interface SharedProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className' | 'name'>,
    ForcedState {
  /** The person's name, or the label of the "more" button. */
  name: string
}

interface PersonProps extends SharedProps {
  kind?: 'person'
  initials: string
  tone?: AvatarTone
}

/** The white circle with an arrow at the end of the people list. */
interface MoreProps extends SharedProps {
  kind: 'more'
  initials?: never
  tone?: never
}

export type PersonItemProps = PersonProps | MoreProps

export function PersonItem({
  kind = 'person',
  name,
  initials,
  tone,
  type = 'button',
  ...rest
}: PersonItemProps) {
  return (
    <button type={type} className={styles.person} {...rest}>
      <span className={styles.circle}>
        {kind === 'more' ? (
          <span className={styles.more}>
            <MdExpandMore aria-hidden="true" />
          </span>
        ) : (
          <Avatar initials={initials ?? ''} tone={tone} size="md" />
        )}
      </span>
      <span className={styles.name}>{name}</span>
    </button>
  )
}
