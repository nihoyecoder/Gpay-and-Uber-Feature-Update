import type { IconType } from 'react-icons'
import { MdArrowBack } from 'react-icons/md'
import { IconButton } from '../IconButton/IconButton'
import styles from './TopBar.module.css'

export interface TopBarProps {
  /** Without onClick the arrow is shown, but inactive. */
  back: { label: string; onClick?: () => void }
  /** Buttons on the right, in order. Without onClick they are inactive. */
  actions?: Array<{ label: string; icon: IconType; onClick?: () => void }>
}

export function TopBar({ back, actions = [] }: TopBarProps) {
  return (
    <div className={styles.bar}>
      <IconButton
        icon={MdArrowBack}
        label={back.label}
        onClick={back.onClick}
        disabled={!back.onClick}
      />
      <div className={styles.actions}>
        {actions.map(({ label, icon, onClick }) => (
          <IconButton key={label} icon={icon} label={label} onClick={onClick} disabled={!onClick} />
        ))}
      </div>
    </div>
  )
}
