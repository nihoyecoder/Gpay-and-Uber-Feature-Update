import type { ReactNode } from 'react'
import {
  MdAccountBalance,
  MdContactless,
  MdCurrencyRupee,
  MdEmojiEvents,
  MdOutlineChargingStation,
  MdQrCodeScanner,
} from 'react-icons/md'
import {
  ActionTile,
  AlertBanner,
  Appear,
  Avatar,
  Notification,
  PersonItem,
  Screen,
  SearchBar,
  ShortcutPill,
} from '../components'
import type { AppEvent } from './flow'
import { home } from './wording'
import type { HomeWording } from './wording'
import styles from './screens.module.css'

const tones = ['violet', 'red', 'green', 'indigo'] as const

export interface HomeScreenProps {
  content: HomeWording
  onEvent: (event: AppEvent) => void
  footer?: ReactNode
}

/** Only the banner and the notification work. Everything else looks inactive. */
export function HomeScreen({ content, onEvent, footer }: HomeScreenProps) {
  const { banner, notification } = content

  return (
    <Screen footer={footer}>
      {notification && (
        <div className={styles.notification}>
          <Notification
            icon={MdCurrencyRupee}
            {...notification}
            onClick={() => onEvent('open-notification')}
          />
        </div>
      )}
      <div className={styles.search}>
        <SearchBar label={home.search} placeholder={home.searchHint} disabled />
        <Avatar {...home.profile} size="sm" />
      </div>
      {banner && (
        <Appear id={banner.body}>
          <div className={styles.banner}>
            <AlertBanner {...banner} onClick={() => onEvent('open-payment')} />
          </div>
        </Appear>
      )}
      <div className={styles.tiles}>
        <ActionTile icon={MdQrCodeScanner} label={home.scan} disabled />
        <ActionTile icon={MdCurrencyRupee} label={home.payAnyone} disabled />
        <ActionTile icon={MdAccountBalance} label={home.bankTransfer} disabled />
        <ActionTile icon={MdOutlineChargingStation} label={home.recharge} disabled />
      </div>
      <div className={styles.pills}>
        <ShortcutPill icon={MdContactless} {...home.tapToPay} disabled />
        <ShortcutPill icon={MdEmojiEvents} {...home.rewards} disabled />
      </div>
      <h3 className={styles.heading}>{home.people}</h3>
      <div className={styles.people}>
        {home.names.map((name, index) => (
          <PersonItem
            key={name}
            name={name}
            initials={name[0]}
            tone={tones[index % tones.length]}
            disabled
          />
        ))}
        <PersonItem kind="more" name={home.more} disabled />
      </div>
    </Screen>
  )
}
