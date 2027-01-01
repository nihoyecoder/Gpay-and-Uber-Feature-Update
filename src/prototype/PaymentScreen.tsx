import { MdMoreVert, MdShare } from 'react-icons/md'
import {
  AlertBanner,
  Appear,
  BankCard,
  Button,
  DetailList,
  DetailRow,
  MessageCard,
  ReceiptHeader,
  Screen,
  Timeline,
  TimelineStep,
  TopBar,
} from '../components'
import type { AppEvent } from './flow'
import { payment, stepStates } from './wording'
import type { PaymentWording } from './wording'
import { cx } from '../components/shared/cx'
import styles from './screens.module.css'

export interface PaymentScreenProps {
  content: PaymentWording
  onEvent: (event: AppEvent) => void
  /** Only when Ria came from Home. Otherwise the arrow is inactive. */
  onBack?: () => void
}

/** One payment, from the first tap to the last receipt. Only the parts that change move. */
export function PaymentScreen({ content, onEvent, onBack }: PaymentScreenProps) {
  const { status, dateTime, alert, message, note, steps, transactionId, buttons } = content

  return (
    <Screen
      contentId={message?.title ?? status?.label}
      top={
        <TopBar
          back={{ label: payment.back, onClick: onBack }}
          actions={[
            { label: payment.share, icon: MdShare },
            { label: payment.more, icon: MdMoreVert },
          ]}
        />
      }
      footer={
        buttons && (
          <Appear id={buttons.map(({ label }) => label).join()}>
            <div className={styles.buttons}>
              {buttons.map(({ label, event }, index) => (
                <Button
                  key={event}
                  variant={index === 0 ? 'filled' : 'outlined'}
                  label={label}
                  onClick={() => onEvent(event)}
                />
              ))}
            </div>
          </Appear>
        )
      }
    >
      <ReceiptHeader
        title={payment.title}
        subtitle={payment.subtitle}
        initials={payment.initials}
        avatarTone="green"
        currency={payment.currency}
        amount={payment.amount}
        status={status}
        dateTime={dateTime}
      />
      {alert && (
        <Appear>
          <div className={styles.block}>
            <AlertBanner {...alert} />
          </div>
        </Appear>
      )}
      {message && (
        <Appear id={message.title}>
          <div className={styles.block}>
            <MessageCard {...message} />
          </div>
        </Appear>
      )}
      {note && (
        <Appear id={note}>
          <p className={cx(styles.note, !message && styles.alone)}>{note}</p>
        </Appear>
      )}
      <div className={styles.block}>
        <BankCard
          title={payment.bank}
          spokenTitle={payment.bankSpoken}
          initials={payment.bankInitials}
          defaultOpen
          details={{
            title: payment.details,
            content: (
              <DetailList>
                <DetailRow label={payment.idLabel} value={transactionId ?? ''} />
                {payment.parties.map((party) => (
                  <DetailRow key={party.label} {...party} />
                ))}
              </DetailList>
            ),
          }}
        >
          {steps && (
            <Timeline label={payment.timeline}>
              {steps.map((step) => (
                <TimelineStep key={step.title} {...step} stateLabel={stepStates[step.state]} />
              ))}
            </Timeline>
          )}
        </BankCard>
      </div>
    </Screen>
  )
}
