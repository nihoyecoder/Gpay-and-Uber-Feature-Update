import { MdBatteryFull, MdSignalCellularAlt, MdWifi } from 'react-icons/md'
import styles from './StatusBar.module.css'

export interface StatusBarProps {
  time: string
}

/** Decoration only, so screen readers skip it. */
export function StatusBar({ time }: StatusBarProps) {
  return (
    <div className={styles.bar} aria-hidden="true">
      <span className={styles.time}>{time}</span>
      <span className={styles.icons}>
        <MdSignalCellularAlt />
        <MdWifi />
        <MdBatteryFull className={styles.battery} />
      </span>
    </div>
  )
}
