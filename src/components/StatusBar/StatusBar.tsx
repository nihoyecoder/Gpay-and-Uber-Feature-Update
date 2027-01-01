import {
  MdBatteryFull,
  MdSignalCellularAlt,
  MdSignalCellularAlt1Bar,
  MdWifi,
} from 'react-icons/md'
import styles from './StatusBar.module.css'

export interface StatusBarProps {
  time: string
  /** weak: one bar of mobile signal and no Wi-Fi. */
  signal?: 'strong' | 'weak'
}

/** Decoration only, so screen readers skip it. */
export function StatusBar({ time, signal = 'strong' }: StatusBarProps) {
  return (
    <div className={styles.bar} aria-hidden="true">
      <span className={styles.time}>{time}</span>
      <span className={styles.icons}>
        {signal === 'weak' ? (
          <span className={styles.weak}>
            <MdSignalCellularAlt className={styles.missing} />
            <MdSignalCellularAlt1Bar />
          </span>
        ) : (
          <>
            <MdSignalCellularAlt />
            <MdWifi />
          </>
        )}
        <MdBatteryFull className={styles.battery} />
      </span>
    </div>
  )
}
