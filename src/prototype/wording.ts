/**
 * Every word in the prototype. Amounts, dates and times are worked out from the
 * story facts below, so they always match. Change a fact and all scenes follow.
 */
import type {
  AppEvent,
  BankAnswer,
  HomeScene,
  PaymentScene,
  ScanProblem,
  ScanScene,
  Scene,
} from './flow'

/* ---------- Story facts ---------- */

const PRICE = 480
const LATE_FEE = 100
const SHOP = 'Kulkarni Medical'
const BANK = 'Bank\u00a0••••2020'
const BANK_SPOKEN = 'Bank account ending 2020'

/** Months count from 0, so 11 is December. */
const scannedOn = new Date(2026, 11, 28, 18, 41)
const paidOn = new Date(2026, 11, 28, 18, 42)
const askedAgain = new Date(2026, 11, 28, 18, 43)
const secondTry = new Date(2026, 11, 28, 18, 44)
const backHome = new Date(2026, 11, 28, 18, 45)
const moneyBack = new Date(2026, 11, 31, 10, 5)
const dueBy = new Date(2027, 0, 2)
const lateOn = new Date(2027, 0, 3, 10, 5)

/* ---------- How amounts and dates are written ---------- */

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

/* \u00a0 is a space that never breaks, so dates and times stay on one line. */
const shortDay = (date: Date) => `${date.getDate()}\u00a0${MONTHS[date.getMonth()]}`
const day = (date: Date) => `${WEEKDAYS[date.getDay()]},\u00a0${shortDay(date)}`
const clock = (date: Date) =>
  `${date.getHours() % 12 || 12}:${String(date.getMinutes()).padStart(2, '0')}`
const time = (date: Date) => `${clock(date)}\u00a0${date.getHours() < 12 ? 'am' : 'pm'}`
const dayAndTime = (date: Date) => `${day(date)}, ${time(date)}`
const fullDate = (date: Date) => `${day(date)}\u00a0${date.getFullYear()}, ${time(date)}`

const price = rupees(PRICE)
const twice = rupees(PRICE * 2)
const fee = rupees(LATE_FEE)

/* ---------- What a scene can contain ---------- */

export interface StepWording {
  state: 'done' | 'current' | 'waiting' | 'upcoming'
  title: string
  meta: string
}

export interface MessageWording {
  tone: 'success' | 'warning'
  title: string
  body: string
}

export interface ButtonWording {
  label: string
  event: AppEvent
}

export interface ScanWording {
  title: string
  body: string
  message?: MessageWording
  steps?: StepWording[]
  /** Most important first. The first one is blue. */
  buttons?: ButtonWording[]
}

export interface PaymentWording {
  status?: { tone: 'neutral' | 'success' | 'warning' | 'error'; label: string }
  dateTime?: string
  alert?: { title: string; body: string }
  /** The only block with a coloured background. */
  message?: MessageWording
  /** Plain text: the reason, or what is going on. */
  note?: string
  steps?: StepWording[]
  transactionId?: string
  /** Most important first. The first one is blue. */
  buttons?: ButtonWording[]
}

export interface HomeWording {
  banner?: { title: string; body: string }
  notification?: { title: string; body: string; time: string }
  /** What comes next when it happens outside the app. Shown on a real phone only. */
  next?: 'skip-ahead' | 'start-again'
}

interface SceneText {
  /** Read out by screen readers when the scene opens. */
  name: string
  /** The line outside the phone. Says what to tap next. */
  hint: string
  /** Time in the status bar. */
  clock: string
}

/* ---------- Pieces used in more than one scene ---------- */

const FIRST_ID = '70014420612'
const SECOND_ID = '70014420644'

const started = (date: Date): StepWording => ({
  state: 'done',
  title: 'Payment started',
  meta: dayAndTime(date),
})
const leftBank = (date: Date): StepWording => ({
  state: 'done',
  title: `${price} left your bank`,
  meta: dayAndTime(date),
})
const refundStarted = (state: 'done' | 'current'): StepWording => ({
  state,
  title: 'Refund started by your bank',
  meta: dayAndTime(askedAgain),
})
const reachedShop = (date: Date): StepWording => ({
  state: 'current',
  title: `Reached ${SHOP}`,
  meta: dayAndTime(date),
})

const mustReturn = `Your bank must return it by ${day(dueBy)}.`
const waitHint = 'Nothing to tap. It moves on by itself.'
const doneHint = 'Tap "Done".'
const endHint = 'That\'s the end. Start again, or change what the bank says.'

const moneyTaken: PaymentWording = {
  status: { tone: 'error', label: 'Payment failed' },
  dateTime: fullDate(paidOn),
  message: { tone: 'warning', title: `Your ${price} is coming back`, body: mustReturn },
  note: "The shop's bank didn't answer. You did nothing wrong.",
  steps: [
    started(paidOn),
    leftBank(paidOn),
    refundStarted('current'),
    { state: 'upcoming', title: `${price} back in your bank`, meta: `By ${day(dueBy)}` },
  ],
  transactionId: FIRST_ID,
  buttons: [
    { label: 'Pay in cash', event: 'pay-in-cash' },
    { label: 'Pay again by UPI', event: 'pay-again' },
  ],
}

const sending = (date: Date): PaymentWording => ({
  status: { tone: 'neutral', label: 'Sending' },
  dateTime: fullDate(date),
  note: 'Waiting for the banks to answer.',
})

const paidReceipt = (sentAt: Date, confirmedAt: Date, id: string): PaymentWording => ({
  status: { tone: 'success', label: 'Paid' },
  dateTime: fullDate(sentAt),
  message: {
    tone: 'success',
    title: `${SHOP} got your ${price}`,
    body: `Your bank confirmed it at ${time(confirmedAt)}.`,
  },
  steps: [started(sentAt), leftBank(sentAt), reachedShop(confirmedAt)],
  transactionId: id,
  buttons: [{ label: 'Done', event: 'done' }],
})

/* ---------- Right after the scan ---------- */

export const scan = { timeline: 'What is working' }

const nothingLeft: MessageWording = {
  tone: 'success',
  title: 'No money has left your bank',
  body: "It's safe to try again, or pay in cash.",
}
const scanWorked: StepWording = { state: 'done', title: 'QR scanned', meta: 'Your scan worked' }
const tryOrCash: ButtonWording[] = [
  { label: 'Try again', event: 'try-again' },
  { label: 'Pay in cash', event: 'pay-in-cash' },
]

export const scanScenes: Record<ScanScene, SceneText & { content: ScanWording }> = {
  'finding-shop': {
    name: 'Finding the shop',
    hint: "Ria just scanned the shop's QR. Nothing to tap yet.",
    clock: clock(scannedOn),
    content: { title: 'Finding the shop', body: 'Your scan worked.' },
  },
  'scan-stuck': {
    name: "UPI isn't answering",
    hint: 'Tap "Try again", or "Pay in cash".',
    clock: clock(scannedOn),
    content: {
      title: "UPI isn't answering",
      body: "It's not your phone. No need to move around or scan again.",
      message: nothingLeft,
      steps: [
        scanWorked,
        { state: 'done', title: 'Internet connected', meta: 'Your connection is fine' },
        { state: 'waiting', title: 'Waiting for UPI', meta: 'No answer yet' },
      ],
      buttons: tryOrCash,
    },
  },
  'weak-internet': {
    name: 'Your internet is weak',
    hint: 'She moves closer to the door. Tap "Try again", or "Pay in cash".',
    clock: clock(scannedOn),
    content: {
      title: 'Your internet is weak',
      body: 'Move closer to the door, then try again. No need to scan again.',
      message: nothingLeft,
      steps: [
        scanWorked,
        { state: 'waiting', title: 'Waiting for internet', meta: 'The signal is weak here' },
        { state: 'upcoming', title: 'Find the shop', meta: 'Needs internet' },
      ],
      buttons: tryOrCash,
    },
  },
}

/* ---------- Payment scenes ---------- */

export const paymentScenes: Record<PaymentScene, SceneText & { content: PaymentWording }> = {
  'qr-scanned': {
    name: `Pay ${SHOP}`,
    hint: `The shop opened. Tap "Pay ${price}".`,
    clock: clock(paidOn),
    content: {
      alert: {
        title: 'UPI is down right now',
        body: 'Payments may get stuck in any app. Keep some cash ready.',
      },
      buttons: [{ label: `Pay ${price}`, event: 'pay' }],
    },
  },
  sending: {
    name: 'Sending',
    hint: waitHint,
    clock: clock(paidOn),
    content: sending(paidOn),
  },
  'not-confirmed': {
    name: 'Not confirmed yet',
    hint: waitHint,
    clock: clock(paidOn),
    content: {
      status: { tone: 'warning', label: 'Not confirmed yet' },
      dateTime: fullDate(paidOn),
      message: {
        tone: 'warning',
        title: "Don't pay by UPI again",
        body: `Your ${price} is with the banks.`,
      },
      steps: [
        started(paidOn),
        {
          state: 'waiting',
          title: 'Waiting for the banks',
          meta: `We'll ask again at ${time(askedAgain)}`,
        },
      ],
      transactionId: FIRST_ID,
    },
  },
  'money-taken': {
    name: 'Money was taken',
    hint: 'Tap "Pay in cash", or try "Pay again by UPI".',
    clock: clock(askedAgain),
    content: moneyTaken,
  },
  'pay-twice': {
    name: 'Before paying twice',
    hint: 'Tap "Pay in cash instead", or pay again anyway.',
    clock: clock(askedAgain),
    content: moneyTaken,
  },
  'payment-reopened': {
    name: 'Payment, opened again',
    hint: doneHint,
    clock: clock(backHome),
    content: { ...moneyTaken, buttons: [{ label: 'Done', event: 'done' }] },
  },
  'money-back': {
    name: 'Money back',
    hint: doneHint,
    clock: clock(moneyBack),
    content: {
      status: { tone: 'success', label: 'Money returned' },
      dateTime: fullDate(moneyBack),
      message: { tone: 'success', title: `Your ${price} is back`, body: `It's in ${BANK}.` },
      steps: [
        started(paidOn),
        leftBank(paidOn),
        refundStarted('done'),
        { state: 'current', title: `${price} back in your bank`, meta: dayAndTime(moneyBack) },
      ],
      transactionId: FIRST_ID,
      buttons: [{ label: 'Done', event: 'done' }],
    },
  },

  /* She pays again by UPI anyway */
  'sending-again': {
    name: 'Sending again',
    hint: waitHint,
    clock: clock(secondTry),
    content: sending(secondTry),
  },
  'paid-again': {
    name: 'Second payment paid',
    hint: doneHint,
    clock: clock(secondTry),
    content: {
      ...paidReceipt(secondTry, secondTry, SECOND_ID),
      message: {
        tone: 'warning',
        title: `Your first ${price} is still coming back`,
        body: mustReturn,
      },
    },
  },

  /* The refund is late */
  'refund-late': {
    name: 'Refund is late',
    hint: `Tap "Done", or skip to ${shortDay(moneyBack)} to see it arrive in time.`,
    clock: clock(lateOn),
    content: {
      status: { tone: 'warning', label: 'Refund is late' },
      dateTime: fullDate(lateOn),
      message: {
        tone: 'warning',
        title: `Your ${price} is late`,
        body: `Your bank owes you ${fee} for each late day.`,
      },
      steps: [
        started(paidOn),
        leftBank(paidOn),
        refundStarted('done'),
        {
          state: 'waiting',
          title: `${price} is 1 day late`,
          meta: `Due by ${day(dueBy)}. ${fee} owed so far.`,
        },
      ],
      transactionId: FIRST_ID,
      buttons: [{ label: 'Done', event: 'done' }],
    },
  },

  /* It reached the shop */
  paid: {
    name: 'Paid',
    hint: doneHint,
    clock: clock(askedAgain),
    content: paidReceipt(paidOn, askedAgain, FIRST_ID),
  },

  /* The money never left */
  'never-left': {
    name: 'The money never left',
    hint: 'Tap "Try again".',
    clock: clock(askedAgain),
    content: {
      status: { tone: 'error', label: 'Payment failed' },
      dateTime: fullDate(paidOn),
      message: {
        tone: 'success',
        title: `Your ${price} never left`,
        body: "It's safe to try again.",
      },
      note: "Your bank didn't answer. You did nothing wrong.",
      steps: [
        started(paidOn),
        {
          state: 'current',
          title: `Confirmed, ${price} never left`,
          meta: dayAndTime(askedAgain),
        },
      ],
      transactionId: FIRST_ID,
      buttons: [{ label: 'Try again', event: 'try-again' }],
    },
  },
  'trying-again': {
    name: 'Sending again',
    hint: waitHint,
    clock: clock(secondTry),
    content: sending(secondTry),
  },
  'paid-second-try': {
    name: 'Paid',
    hint: doneHint,
    clock: clock(secondTry),
    content: paidReceipt(secondTry, secondTry, SECOND_ID),
  },
}

/* ---------- Home scenes ---------- */

export const homeScenes: Record<HomeScene, SceneText & { content: HomeWording }> = {
  'home-waiting': {
    name: 'Home, refund on its way',
    hint: `Skip ahead to ${shortDay(moneyBack)}, or tap the yellow banner.`,
    clock: clock(backHome),
    content: {
      banner: { title: SHOP, body: `${price} is coming back by ${day(dueBy)}` },
      next: 'skip-ahead',
    },
  },
  notification: {
    name: 'Home, new notification',
    hint: 'Tap the notification.',
    clock: clock(moneyBack),
    content: {
      notification: {
        title: `Your ${price} is back`,
        body: `${SHOP}, returned to ${BANK}`,
        time: dayAndTime(moneyBack),
      },
    },
  },
  'the-end': {
    name: 'Home, all done',
    hint: endHint,
    clock: clock(moneyBack),
    content: { next: 'start-again' },
  },
  'home-late': {
    name: 'Home, refund is late',
    hint: 'That\'s the end. Start again, or tap the yellow banner.',
    clock: clock(lateOn),
    content: {
      banner: {
        title: SHOP,
        body: `${price} is late. Your bank owes you ${fee} for each late day.`,
      },
      next: 'start-again',
    },
  },
  'home-paid': {
    name: 'Home, all done',
    hint: endHint,
    clock: clock(backHome),
    content: { next: 'start-again' },
  },
  'home-cash': {
    name: 'Home, no money taken',
    hint: 'She used cash, so there is no refund to wait for. Start again.',
    clock: clock(paidOn),
    content: { next: 'start-again' },
  },
}

export function isHomeScene(scene: Scene): scene is HomeScene {
  return Object.hasOwn(homeScenes, scene)
}

export function isScanScene(scene: Scene): scene is ScanScene {
  return Object.hasOwn(scanScenes, scene)
}

export function sceneText(scene: Scene): SceneText {
  if (isHomeScene(scene)) return homeScenes[scene]
  return isScanScene(scene) ? scanScenes[scene] : paymentScenes[scene]
}

/* ---------- Words that stay the same on every payment ---------- */

export const payment = {
  title: `To ${SHOP}`,
  subtitle: 'kulkarni@demo',
  initials: 'K',
  currency: '₹',
  amount: String(PRICE),
  bank: BANK,
  bankSpoken: BANK_SPOKEN,
  bankInitials: 'B',
  back: 'Back',
  share: 'Share receipt',
  more: 'More options',
  timeline: 'Payment progress',
  details: 'Payment details',
  idLabel: 'Transaction ID',
  parties: [
    { label: 'To: Demo Bank\u00a0••••4410', value: `${SHOP}, kulkarni@demo` },
    { label: `From: ${BANK}`, value: 'Ria, ria@demo' },
  ],
}

/** Read out before each step of the timeline. */
export const stepStates: Record<StepWording['state'], string> = {
  done: 'Done',
  current: 'Now',
  waiting: 'Waiting',
  upcoming: 'Next',
}

/* ---------- The sheet before paying twice ---------- */

export const payTwice = {
  title: `That makes ${twice}`,
  sum: {
    parts: [
      { amount: price, label: 'Already taken' },
      { amount: price, label: 'Paying again' },
    ],
    total: { amount: twice, label: 'Out of your bank' },
    spoken: `${price} already taken, plus ${price} paying again, is ${twice} out of your bank.`,
  },
  body: `Your first ${price} isn't back yet. ${mustReturn}`,
  close: 'Close',
  cash: 'Pay in cash instead',
  again: `Pay ${price} again by UPI`,
}

/* ---------- Home screen ---------- */

export const home = {
  search: 'Search',
  searchHint: 'Pay people and shops',
  profile: { initials: 'R', label: 'Ria' },
  scan: 'Scan any QR code',
  payAnyone: 'Pay anyone',
  bankTransfer: 'Bank transfer',
  recharge: 'Mobile recharge',
  tapToPay: { label: 'Tap to pay', value: 'View cards' },
  rewards: { label: 'Rewards', value: 'View offers' },
  people: 'People',
  names: ['Anil', 'Devika', 'Farah', 'Joseph', 'Meera', 'Nisha', 'Vikram'],
  more: 'More',
}

/* ---------- Outside the phone ---------- */

export const controls = {
  title: 'Payments concept demo',
  panel: 'Demo controls',
  scanQuestion: 'Why is the scan stuck?',
  problems: {
    'upi-down': 'UPI is down',
    'weak-internet': 'Weak internet',
  } satisfies Record<ScanProblem, string>,
  question: 'What does the bank say?',
  answers: {
    'money-taken': 'Money was taken',
    'reached-shop': 'It reached the shop',
    'never-left': 'The money never left',
  } satisfies Record<BankAnswer, string>,
  skip: 'Skip ahead',
  skipOff: 'Only when the money was taken.',
  days: [
    { to: 'notification', label: shortDay(moneyBack) },
    { to: 'refund-late', label: shortDay(lateOn) },
  ],
  back: 'Back',
  startAgain: 'Start again',
  pinNote: 'In the real app, Ria enters her PIN after tapping Pay.',
  credit:
    "Concept project, not affiliated with Google. Inspired by Polashi Bordoloi's Google Pay case study.",
  /** The small tag inside the phone. On a real phone it opens the controls. */
  tag: 'Concept demo',
  close: 'Close',
  phoneNext: {
    'skip-ahead': `Skip ahead to ${shortDay(moneyBack)}`,
    'start-again': 'Start again',
  },
} as const
