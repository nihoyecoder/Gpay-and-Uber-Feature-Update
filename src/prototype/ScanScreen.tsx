import { MdQrCodeScanner } from 'react-icons/md'
import { Appear, IconHeader, MessageCard, Screen, TopBar } from '../components'
import type { AppEvent } from './flow'
import { Buttons, Steps } from './ScreenParts'
import { payment, scan } from './wording'
import type { ScanWording } from './wording'
import styles from './screens.module.css'

export interface ScanScreenProps {
  content: ScanWording
  onEvent: (event: AppEvent) => void
}

/** After the scan, before the shop opens. If that takes long, it says what is wrong. */
export function ScanScreen({ content, onEvent }: ScanScreenProps) {
  const { title, body, message, steps, buttons } = content

  return (
    <Screen
      contentId={title}
      top={<TopBar back={{ label: payment.back }} />}
      footer={buttons && <Buttons buttons={buttons} onEvent={onEvent} />}
    >
      <IconHeader icon={MdQrCodeScanner} title={title} body={body} />
      {message && (
        <Appear id={message.title}>
          <div className={styles.block}>
            <MessageCard {...message} />
          </div>
        </Appear>
      )}
      {steps && (
        <Appear>
          <div className={styles.block}>
            <div className={styles.card}>
              <Steps label={scan.timeline} steps={steps} />
            </div>
          </div>
        </Appear>
      )}
    </Screen>
  )
}
