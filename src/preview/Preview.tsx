import { useState } from 'react'
import {
  MdAccountBalance,
  MdContactless,
  MdCurrencyRupee,
  MdEmojiEvents,
  MdMoreVert,
  MdOutlineChargingStation,
  MdQrCodeScanner,
  MdRocketLaunch,
  MdShare,
} from 'react-icons/md'
import {
  ActionTile,
  AlertBanner,
  AmountSum,
  Appear,
  Avatar,
  BankCard,
  BottomSheet,
  BottomSheetPanel,
  Button,
  DetailList,
  DetailRow,
  Divider,
  IconButton,
  IconHeader,
  MessageCard,
  Notification,
  PersonItem,
  PhoneFrame,
  ReceiptHeader,
  Screen,
  SearchBar,
  ShortcutPill,
  StatusBar,
  StatusLabel,
  Timeline,
  TimelineStep,
  TopBar,
} from '../components'
import { Specimen, State } from './Specimen'
import { Tokens } from './Tokens'
import styles from './Preview.module.css'

const nav = [
  ['colour', 'Colour'],
  ['type', 'Type'],
  ['space', 'Spacing and more'],
  ['basics', 'Basics'],
  ['home', 'Home'],
  ['receipt', 'Receipt'],
  ['layout', 'Layout'],
]

const nothing = () => {}

const refundBanner = {
  title: 'Kulkarni Medical',
  body: '₹480 is coming back by Sat, 2 Jan',
  onClick: nothing,
}

const message = {
  icon: MdCurrencyRupee,
  title: 'Your ₹480 is back',
  body: 'Kulkarni Medical, returned to Bank ••••2020',
  time: 'Thu, 31 Dec, 10:05 am',
}

const sum = {
  parts: [
    { amount: '₹480', label: 'Already taken' },
    { amount: '₹480', label: 'Paying again' },
  ],
  total: { amount: '₹960', label: 'Out of your bank' },
  spoken: '₹480 already taken, plus ₹480 paying again, is ₹960 out of your bank.',
}

const sheetText = {
  title: 'Your money has not come back yet',
  body: 'Your last payment to Kulkarni Medical took ₹480 from your account. Paying again now could mean two payments.',
  closeLabel: 'Close',
}

export function Preview() {
  const [sheetOpen, setSheetOpen] = useState(false)
  const [shown, setShown] = useState(false)

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1>Design system preview</h1>
        <p>Tokens and components for a payments concept demo. This page is not an app screen.</p>
        <nav aria-label="Sections">
          <ul className={styles.nav}>
            {nav.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className={styles.main}>
        <Tokens />

        <section id="basics" className={styles.section}>
          <h2>Basics</h2>

          <Specimen name="Button" wide>
            <State name="Filled">
              <Button label="Pay ₹480 again" />
            </State>
            <State name="Filled, pressed">
              <Button label="Pay ₹480 again" data-state="pressed" />
            </State>
            <State name="Filled, focus">
              <Button label="Pay ₹480 again" data-state="focus" />
            </State>
            <State name="Filled, disabled">
              <Button label="Pay ₹480 again" disabled />
            </State>
            <State name="Outlined">
              <Button variant="outlined" label="Pay from another account" />
            </State>
            <State name="Outlined, pressed">
              <Button variant="outlined" label="Pay from another account" data-state="pressed" />
            </State>
            <State name="Outlined, focus">
              <Button variant="outlined" label="Pay from another account" data-state="focus" />
            </State>
            <State name="Outlined, disabled">
              <Button variant="outlined" label="Pay from another account" disabled />
            </State>
            <State name="Text">
              <Button variant="text" label="Pay ₹480 again by UPI" />
            </State>
            <State name="Text, pressed">
              <Button variant="text" label="Pay ₹480 again by UPI" data-state="pressed" />
            </State>
            <State name="Text, focus">
              <Button variant="text" label="Pay ₹480 again by UPI" data-state="focus" />
            </State>
            <State name="Text, disabled">
              <Button variant="text" label="Pay ₹480 again by UPI" disabled />
            </State>
            <State name="Pill">
              <Button variant="pill" label="Tell me" />
            </State>
            <State name="Pill, pressed">
              <Button variant="pill" label="Tell me" data-state="pressed" />
            </State>
            <State name="Pill, focus">
              <Button variant="pill" label="Tell me" data-state="focus" />
            </State>
            <State name="Pill, disabled">
              <Button variant="pill" label="Tell me" disabled />
            </State>
          </Specimen>

          <Specimen name="IconButton">
            <State name="Default">
              <IconButton icon={MdShare} label="Share receipt" />
            </State>
            <State name="Pressed">
              <IconButton icon={MdShare} label="Share receipt" data-state="pressed" />
            </State>
            <State name="Focus">
              <IconButton icon={MdShare} label="Share receipt" data-state="focus" />
            </State>
            <State name="Disabled">
              <IconButton icon={MdShare} label="Share receipt" disabled />
            </State>
          </Specimen>

          <Specimen name="Avatar" note="Initials only. Photos are never used.">
            <State name="Large, 72">
              <Avatar initials="K" tone="green" size="lg" />
            </State>
            <State name="Medium, 52">
              <Avatar initials="A" tone="violet" />
            </State>
            <State name="Medium">
              <Avatar initials="D" tone="red" />
            </State>
            <State name="Medium">
              <Avatar initials="M" tone="indigo" />
            </State>
            <State name="Small, 32">
              <Avatar initials="R" size="sm" label="Ria" />
            </State>
            <State name="Extra small, 24">
              <Avatar initials="S" size="xs" />
            </State>
          </Specimen>

          <Specimen name="StatusLabel">
            <State name="Neutral">
              <StatusLabel tone="neutral" label="Sending" />
            </State>
            <State name="Success">
              <StatusLabel tone="success" label="Payment complete" />
            </State>
            <State name="Warning">
              <StatusLabel tone="warning" label="Payment pending" />
            </State>
            <State name="Error">
              <StatusLabel tone="error" label="Payment failed" />
            </State>
          </Specimen>

          <Specimen name="Divider" wide>
            <State name="Full">
              <Divider />
            </State>
            <State name="Short">
              <Divider length="short" />
            </State>
          </Specimen>

          <Specimen name="Appear" note="New content makes room and fades in over 250 ms." wide>
            <State name="Press to show">
              <Button
                variant="outlined"
                label={shown ? 'Hide the message' : 'Show the message'}
                onClick={() => setShown(!shown)}
              />
              {shown && (
                <Appear>
                  <MessageCard
                    tone="warning"
                    title="Your ₹480 is coming back"
                    body="Your bank must return it by Sat, 2 Jan."
                  />
                </Appear>
              )}
            </State>
          </Specimen>
        </section>

        <section id="home" className={styles.section}>
          <h2>Home</h2>

          <Specimen name="SearchBar" wide>
            <State name="Default">
              <SearchBar label="Search" placeholder="Pay people and shops" />
            </State>
            <State name="Filled in">
              <SearchBar label="Search" placeholder="Pay people and shops" defaultValue="Kulkarni" />
            </State>
            <State name="Pressed">
              <SearchBar label="Search" placeholder="Pay people and shops" data-state="pressed" />
            </State>
            <State name="Focus">
              <SearchBar label="Search" placeholder="Pay people and shops" data-state="focus" />
            </State>
            <State name="Disabled">
              <SearchBar label="Search" placeholder="Pay people and shops" disabled />
            </State>
          </Specimen>

          <Specimen name="AlertBanner" wide>
            <State name="Default">
              <AlertBanner
                title="UPI is slow right now"
                body="Payments may take longer than usual"
                action={{ label: 'Tell me' }}
              />
            </State>
            <State name="Button pressed">
              <AlertBanner
                title="UPI is slow right now"
                body="Payments may take longer than usual"
                action={{ label: 'Tell me' }}
                data-state="pressed"
              />
            </State>
            <State name="Button focus">
              <AlertBanner
                title="UPI is slow right now"
                body="Payments may take longer than usual"
                action={{ label: 'Tell me' }}
                data-state="focus"
              />
            </State>
            <State name="Button disabled">
              <AlertBanner
                title="UPI is slow right now"
                body="Payments may take longer than usual"
                action={{ label: 'We will tell you', disabled: true }}
              />
            </State>
            <State name="No button">
              <AlertBanner title="UPI is slow right now" body="Payments may take longer than usual" />
            </State>
            <State name="Tappable">
              <AlertBanner {...refundBanner} />
            </State>
            <State name="Tappable, pressed">
              <AlertBanner {...refundBanner} data-state="pressed" />
            </State>
            <State name="Tappable, focus">
              <AlertBanner {...refundBanner} data-state="focus" />
            </State>
          </Specimen>

          <Specimen name="ActionTile">
            <State name="Default">
              <ActionTile icon={MdQrCodeScanner} label="Scan any QR code" />
            </State>
            <State name="Default">
              <ActionTile icon={MdCurrencyRupee} label="Pay anyone" />
            </State>
            <State name="Pressed">
              <ActionTile icon={MdAccountBalance} label="Bank transfer" data-state="pressed" />
            </State>
            <State name="Focus">
              <ActionTile icon={MdOutlineChargingStation} label="Mobile recharge" data-state="focus" />
            </State>
            <State name="Disabled">
              <ActionTile icon={MdAccountBalance} label="Bank transfer" disabled />
            </State>
          </Specimen>

          <Specimen name="ShortcutPill">
            <State name="Default">
              <ShortcutPill icon={MdContactless} label="Tap to pay" value="View cards" />
            </State>
            <State name="Attention">
              <ShortcutPill
                icon={MdRocketLaunch}
                label="Small payments"
                value="₹40 left"
                valueTone="attention"
              />
            </State>
            <State name="Pressed">
              <ShortcutPill icon={MdEmojiEvents} label="Rewards" value="₹60" data-state="pressed" />
            </State>
            <State name="Focus">
              <ShortcutPill icon={MdEmojiEvents} label="Rewards" value="₹60" data-state="focus" />
            </State>
            <State name="Disabled">
              <ShortcutPill icon={MdEmojiEvents} label="Rewards" value="₹60" disabled />
            </State>
          </Specimen>

          <Specimen name="PersonItem">
            <State name="Default">
              <PersonItem name="Kulkarni Medical" initials="K" tone="green" />
            </State>
            <State name="Pressed">
              <PersonItem name="Anil" initials="A" tone="violet" data-state="pressed" />
            </State>
            <State name="Focus">
              <PersonItem name="Devika" initials="D" tone="red" data-state="focus" />
            </State>
            <State name="Disabled">
              <PersonItem name="Meera" initials="M" tone="indigo" disabled />
            </State>
            <State name="More">
              <PersonItem kind="more" name="More" />
            </State>
            <State name="More, pressed">
              <PersonItem kind="more" name="More" data-state="pressed" />
            </State>
          </Specimen>

          <Specimen name="Notification" wide>
            <State name="Default">
              <Notification {...message} />
            </State>
            <State name="Pressed">
              <Notification {...message} data-state="pressed" />
            </State>
            <State name="Focus">
              <Notification {...message} data-state="focus" />
            </State>
          </Specimen>
        </section>

        <section id="receipt" className={styles.section}>
          <h2>Receipt</h2>

          <Specimen name="IconHeader" note="For a screen that has no payment to show yet." wide>
            <State name="Default">
              <IconHeader
                icon={MdQrCodeScanner}
                title="UPI isn't answering"
                body="It's not your phone. No need to move around or scan again."
              />
            </State>
          </Specimen>

          <Specimen name="ReceiptHeader" wide>
            <State name="Before paying">
              <ReceiptHeader
                title="To Kulkarni Medical"
                subtitle="+91 ••••• •4410"
                initials="K"
                avatarTone="green"
                currency="₹"
                amount="480"
              />
            </State>
            <State name="Error">
              <ReceiptHeader
                title="To Kulkarni Medical"
                subtitle="+91 ••••• •4410"
                initials="K"
                avatarTone="green"
                currency="₹"
                amount="480"
                status={{ tone: 'error', label: 'Payment failed' }}
                dateTime="12 Jan 2027, 11:30 am"
              />
            </State>
            <State name="Warning">
              <ReceiptHeader
                title="To Kulkarni Medical"
                subtitle="+91 ••••• •4410"
                initials="K"
                avatarTone="green"
                currency="₹"
                amount="480"
                status={{ tone: 'warning', label: 'Payment pending' }}
                dateTime="12 Jan 2027, 11:30 am"
              />
            </State>
            <State name="Success, long amount">
              <ReceiptHeader
                title="To Kulkarni Medical"
                subtitle="+91 ••••• •4410"
                initials="K"
                avatarTone="green"
                currency="₹"
                amount="1,00,480"
                status={{ tone: 'success', label: 'Payment complete' }}
                dateTime="12 Jan 2027, 11:30 am"
              />
            </State>
          </Specimen>

          <Specimen name="MessageCard" wide>
            <State name="Success">
              <MessageCard
                tone="success"
                title="No money left your account"
                body="Your ₹480 is still in your account ••••2206."
              />
            </State>
            <State name="Warning">
              <MessageCard
                tone="warning"
                title="Money left your account"
                body="Kulkarni Medical did not get it. Your ₹480 will come back to your account ••••2206."
              />
            </State>
            <State name="Error">
              <MessageCard
                tone="error"
                title="Why it failed"
                body="Your bank did not answer in time, so the payment stopped."
              />
            </State>
            <State name="Error, can be closed">
              <MessageCard
                tone="error"
                title="Why it failed"
                body="Your bank did not answer in time, so the payment stopped."
                dismiss={{ label: 'Hide the reason', onClick: nothing }}
              />
            </State>
            <State name="Close button pressed">
              <MessageCard
                tone="error"
                title="Why it failed"
                body="Your bank did not answer in time, so the payment stopped."
                dismiss={{ label: 'Hide the reason', onClick: nothing }}
                data-state="pressed"
              />
            </State>
            <State name="Close button focus">
              <MessageCard
                tone="error"
                title="Why it failed"
                body="Your bank did not answer in time, so the payment stopped."
                dismiss={{ label: 'Hide the reason', onClick: nothing }}
                data-state="focus"
              />
            </State>
          </Specimen>

          <Specimen name="BankCard" note="Tap the top row to open and close it." wide>
            <State name="Open">
              <BankCard
                title="Sample Bank ••••2206"
                spokenTitle="Sample Bank, account ending 2206"
                initials="S"
                defaultOpen
                details={{
                  title: 'Payment details',
                  content: (
                    <DetailList>
                      <DetailRow label="Transaction ID" value="70014420612" />
                      <DetailRow
                        label="To: Demo Bank ••••4410"
                        value="Kulkarni Medical • kulkarni@demo"
                      />
                      <DetailRow label="From: Sample Bank ••••2206" value="Ria • ria@demo" />
                    </DetailList>
                  ),
                }}
              >
                <Timeline label="Payment progress">
                  <TimelineStep
                    state="done"
                    title="Payment started"
                    meta="11:30 am, 12 January"
                    stateLabel="Done"
                  />
                  <TimelineStep
                    state="current"
                    title="Checked, ₹480 not taken"
                    meta="11:32 am, 12 January"
                    stateLabel="Now"
                  />
                </Timeline>
              </BankCard>
            </State>
            <State name="Nothing to open">
              <BankCard title="Sample Bank ••••2206" initials="S" />
            </State>
            <State name="Closed">
              <BankCard
                title="Sample Bank ••••2206"
                spokenTitle="Sample Bank, account ending 2206"
                initials="S"
              >
                <DetailList>
                  <DetailRow label="Transaction ID" value="70014420612" />
                </DetailList>
              </BankCard>
            </State>
            <State name="Pressed">
              <BankCard title="Sample Bank ••••2206" initials="S" data-state="pressed">
                <DetailList>
                  <DetailRow label="Transaction ID" value="70014420612" />
                </DetailList>
              </BankCard>
            </State>
            <State name="Focus">
              <BankCard title="Sample Bank ••••2206" initials="S" data-state="focus">
                <DetailList>
                  <DetailRow label="Transaction ID" value="70014420612" />
                </DetailList>
              </BankCard>
            </State>
          </Specimen>

          <Specimen name="Timeline and TimelineStep" wide>
            <State name="Done, current, upcoming">
              <Timeline label="Refund progress">
                <TimelineStep
                  state="done"
                  title="Payment started"
                  meta="11:30 am, 12 January"
                  stateLabel="Done"
                />
                <TimelineStep
                  state="done"
                  title="₹480 left your account"
                  meta="11:30 am, 12 January"
                  stateLabel="Done"
                />
                <TimelineStep
                  state="current"
                  title="Your bank started the refund"
                  meta="11:32 am, 12 January"
                  stateLabel="Now"
                />
                <TimelineStep
                  state="upcoming"
                  title="₹480 back in your account"
                  meta="Expected by 15 January"
                  stateLabel="Next"
                />
              </Timeline>
            </State>
            <State name="Done, waiting">
              <Timeline label="Payment progress">
                <TimelineStep
                  state="done"
                  title="Payment started"
                  meta="Mon, 28 Dec, 6:42 pm"
                  stateLabel="Done"
                />
                <TimelineStep
                  state="waiting"
                  title="Waiting for the banks"
                  meta="We'll ask again at 6:43 pm"
                  stateLabel="Waiting"
                />
              </Timeline>
            </State>
            <State name="Done, failed">
              <Timeline label="Payment progress">
                <TimelineStep
                  state="done"
                  title="Payment started"
                  meta="11:30 am, 12 January"
                  stateLabel="Done"
                />
                <TimelineStep
                  state="failed"
                  title="Your bank did not answer"
                  meta="11:32 am, 12 January"
                  stateLabel="Failed"
                />
              </Timeline>
            </State>
          </Specimen>

          <Specimen name="DetailRow" wide>
            <State name="Default">
              <DetailList>
                <DetailRow label="Transaction ID" value="70014420612" />
                <DetailRow
                  label="Paid from"
                  value="Sample Bank ••••2206"
                  spokenValue="Sample Bank, account ending 2206"
                />
              </DetailList>
            </State>
            <State name="Long value">
              <DetailList>
                <DetailRow
                  label="Reference"
                  value="KULKARNIMEDICAL2027011211300070014420612RIA480"
                />
              </DetailList>
            </State>
          </Specimen>

          <Specimen name="AmountSum" wide>
            <State name="Default">
              <AmountSum {...sum} />
            </State>
          </Specimen>
        </section>

        <section id="layout" className={styles.section}>
          <h2>Layout</h2>

          <Specimen name="StatusBar" wide>
            <State name="Default">
              <StatusBar time="11:32" />
            </State>
            <State name="Weak signal">
              <StatusBar time="11:32" signal="weak" />
            </State>
          </Specimen>

          <Specimen name="TopBar" wide>
            <State name="With actions">
              <TopBar
                back={{ label: 'Back', onClick: nothing }}
                actions={[
                  { label: 'Share receipt', icon: MdShare, onClick: nothing },
                  { label: 'More options', icon: MdMoreVert, onClick: nothing },
                ]}
              />
            </State>
            <State name="Back only">
              <TopBar back={{ label: 'Back', onClick: nothing }} />
            </State>
            <State name="Inactive">
              <TopBar
                back={{ label: 'Back' }}
                actions={[
                  { label: 'Share receipt', icon: MdShare },
                  { label: 'More options', icon: MdMoreVert },
                ]}
              />
            </State>
          </Specimen>

          <Specimen
            name="BottomSheet"
            note="Look only. Use the phone below to try the real one with a keyboard."
            wide
          >
            <State name="Warning">
              <div className={styles.sheetStage}>
                <BottomSheetPanel {...sheetText}>
                  <Button label="Wait for the refund" />
                  <Button variant="outlined" label="Pay again anyway" />
                </BottomSheetPanel>
              </div>
            </State>
            <State name="Warning, with a sum">
              <div className={styles.sheetStage}>
                <BottomSheetPanel
                  title="That makes ₹960"
                  extra={<AmountSum {...sum} />}
                  body="Your first ₹480 isn't back yet."
                  closeLabel="Close"
                >
                  <Button label="Pay in cash instead" />
                  <Button variant="text" label="Pay ₹480 again by UPI" />
                </BottomSheetPanel>
              </div>
            </State>
            <State name="Success, handle pressed">
              <div className={styles.sheetStage}>
                <BottomSheetPanel
                  data-state="pressed"
                  tone="success"
                  title="We will tell you"
                  body="You will get a message when your ₹480 is back."
                  closeLabel="Close"
                >
                  <Button label="Done" />
                </BottomSheetPanel>
              </div>
            </State>
            <State name="Error, handle focus">
              <div className={styles.sheetStage}>
                <BottomSheetPanel
                  data-state="focus"
                  tone="error"
                  title="This payment cannot go through"
                  body="Your bank is not taking payments right now."
                  closeLabel="Close"
                >
                  <Button label="Pay from another account" />
                </BottomSheetPanel>
              </div>
            </State>
          </Specimen>

          <Specimen
            name="PhoneFrame and Screen"
            note="An iPhone 18 Pro at real size. Screen keeps the buttons in view. On a small screen the frame goes away."
          >
            <div className={styles.phone}>
              <PhoneFrame time="6:43">
                <Screen
                  top={<TopBar back={{ label: 'Back', onClick: nothing }} />}
                  footer={<Button label="Open sheet" onClick={() => setSheetOpen(true)} />}
                >
                  <p>Open the sheet, then press Tab and Escape.</p>
                </Screen>
                <BottomSheet {...sheetText} open={sheetOpen} onClose={() => setSheetOpen(false)}>
                  <Button label="Wait for the refund" onClick={() => setSheetOpen(false)} />
                  <Button
                    variant="outlined"
                    label="Pay again anyway"
                    onClick={() => setSheetOpen(false)}
                  />
                </BottomSheet>
              </PhoneFrame>
            </div>
          </Specimen>
        </section>
      </main>
    </div>
  )
}
