/**
 * The whole flow in one place: every scene, where each tap leads, and which
 * scenes move on by themselves. All words live in wording.ts.
 *
 * Scene names are also the web addresses, for example ?scene=money-taken
 */

/** What the bank says when the app asks again. Picked outside the phone. */
export const bankAnswers = ['money-taken', 'reached-shop', 'never-left'] as const
export type BankAnswer = (typeof bankAnswers)[number]

/** Why the app can't find the shop after the scan. Picked outside the phone. */
export const scanProblems = ['upi-down', 'weak-internet'] as const
export type ScanProblem = (typeof scanProblems)[number]

/** Both are picked outside the phone. */
export interface Choices {
  problem: ScanProblem
  answer: BankAnswer
}

/** Scenes between the scan and the payment, while the app looks for the shop. */
export type ScanScene = 'finding-shop' | 'scan-stuck' | 'weak-internet'

/** Scenes that show one payment. */
export type PaymentScene =
  | 'qr-scanned'
  | 'sending'
  | 'not-confirmed'
  | 'money-taken'
  | 'pay-twice'
  | 'payment-reopened'
  | 'money-back'
  | 'sending-again'
  | 'paid-again'
  | 'refund-late'
  | 'paid'
  | 'never-left'
  | 'trying-again'
  | 'paid-second-try'

/** Scenes that show the home screen. */
export type HomeScene =
  | 'home-waiting'
  | 'notification'
  | 'the-end'
  | 'home-late'
  | 'home-paid'
  | 'home-cash'

export type Scene = ScanScene | PaymentScene | HomeScene

/** Everything that can happen inside the phone. */
export type AppEvent =
  | 'pay'
  | 'pay-in-cash'
  | 'pay-again'
  | 'pay-again-anyway'
  | 'close-sheet'
  | 'try-again'
  | 'open-payment'
  | 'open-notification'
  | 'done'
  | 'wait-is-over'

interface SceneRules {
  /** Where each event leads. */
  on: Partial<Record<AppEvent, Scene | ((choices: Choices) => Scene)>>
  /** Moves on by itself after this many milliseconds. */
  waits?: number
  /** Only passing through, so "Back" skips it. */
  passing?: boolean
  /** The scene before this one. "Back" uses it when a scene was opened from a link. */
  before?: Scene
  /** The bank answers that can lead here. Left out: all of them. */
  answers?: readonly BankAnswer[]
  /** The scan problem this scene explains. */
  problem?: ScanProblem
}

/** Nobody waits longer than this without being told what is wrong. */
const FINDING_THE_SHOP = 3000
const SENDING = 2000
const ASKING_THE_BANKS = 6000

/** What the phone shows for each scan problem. */
const explained: Record<ScanProblem, Scene> = {
  'upi-down': 'scan-stuck',
  'weak-internet': 'weak-internet',
}

/** Where each answer from the bank leads. */
const outcomes: Record<BankAnswer, Scene> = {
  'money-taken': 'money-taken',
  'reached-shop': 'paid',
  'never-left': 'never-left',
}

const taken = ['money-taken'] as const
const neverLeft = ['never-left'] as const

const rules: Record<Scene, SceneRules> = {
  /* ---------- Right after the scan ---------- */
  'finding-shop': {
    on: { 'wait-is-over': ({ problem }) => explained[problem] },
    waits: FINDING_THE_SHOP,
  },
  'scan-stuck': {
    on: { 'try-again': 'qr-scanned', 'pay-in-cash': 'home-cash' },
    before: 'finding-shop',
    problem: 'upi-down',
  },
  'weak-internet': {
    on: { 'try-again': 'qr-scanned', 'pay-in-cash': 'home-cash' },
    before: 'finding-shop',
    problem: 'weak-internet',
  },
  'home-cash': { on: {}, before: 'scan-stuck' },

  /* ---------- Main flow ---------- */
  'qr-scanned': { on: { pay: 'sending' }, before: 'scan-stuck' },
  sending: {
    on: { 'wait-is-over': 'not-confirmed' },
    waits: SENDING,
    passing: true,
    before: 'qr-scanned',
  },
  'not-confirmed': {
    on: { 'wait-is-over': ({ answer }) => outcomes[answer] },
    waits: ASKING_THE_BANKS,
    before: 'qr-scanned',
  },
  'money-taken': {
    on: { 'pay-in-cash': 'home-waiting', 'pay-again': 'pay-twice' },
    before: 'not-confirmed',
    answers: taken,
  },
  'pay-twice': {
    on: {
      'pay-in-cash': 'home-waiting',
      'pay-again-anyway': 'sending-again',
      'close-sheet': 'money-taken',
    },
    before: 'money-taken',
    answers: taken,
  },
  'home-waiting': {
    on: { 'open-payment': 'payment-reopened' },
    before: 'money-taken',
    answers: taken,
  },
  'payment-reopened': { on: { done: 'home-waiting' }, before: 'home-waiting', answers: taken },
  notification: {
    on: { 'open-notification': 'money-back' },
    before: 'home-waiting',
    answers: taken,
  },
  'money-back': { on: { done: 'the-end' }, before: 'notification', answers: taken },
  'the-end': { on: {}, before: 'money-back', answers: taken },

  /* ---------- She pays again by UPI anyway ---------- */
  'sending-again': {
    on: { 'wait-is-over': 'paid-again' },
    waits: SENDING,
    passing: true,
    before: 'pay-twice',
    answers: taken,
  },
  'paid-again': { on: { done: 'home-waiting' }, before: 'pay-twice', answers: taken },

  /* ---------- The refund is late ---------- */
  'refund-late': { on: { done: 'home-late' }, before: 'home-waiting', answers: taken },
  'home-late': { on: { 'open-payment': 'refund-late' }, before: 'refund-late', answers: taken },

  /* ---------- It reached the shop ---------- */
  paid: { on: { done: 'home-paid' }, before: 'not-confirmed', answers: ['reached-shop'] },
  'home-paid': { on: {}, before: 'paid', answers: ['reached-shop', 'never-left'] },

  /* ---------- The money never left ---------- */
  'never-left': { on: { 'try-again': 'trying-again' }, before: 'not-confirmed', answers: neverLeft },
  'trying-again': {
    on: { 'wait-is-over': 'paid-second-try' },
    waits: SENDING,
    passing: true,
    before: 'never-left',
    answers: neverLeft,
  },
  'paid-second-try': { on: { done: 'home-paid' }, before: 'never-left', answers: neverLeft },
}

/* ---------- The machine ---------- */

export interface FlowState extends Choices {
  scene: Scene
  /** Scenes to go back through, oldest first. */
  past: readonly Scene[]
}

export type FlowAction =
  /** Something happened inside the phone. */
  | { type: 'app'; event: AppEvent }
  /** The controls outside the phone. */
  | { type: 'choose-problem'; problem: ScanProblem }
  | { type: 'choose-answer'; answer: BankAnswer }
  | { type: 'skip-ahead'; to: 'notification' | 'refund-late' }
  | { type: 'back' }
  | { type: 'start-again' }

export const firstScene: Scene = 'finding-shop'

export function isScene(name: string | null): name is Scene {
  return name !== null && Object.hasOwn(rules, name)
}

/** Opens any scene directly, with the steps before it filled in for "Back". */
export function openScene(scene: Scene): FlowState {
  const past: Scene[] = []
  for (let step = rules[scene].before; step; step = rules[step].before) past.unshift(step)
  return { scene, ...choicesFor(scene, { problem: 'upi-down', answer: 'money-taken' }), past }
}

export function flowReducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case 'app': {
      const target = rules[state.scene].on[action.event]
      if (!target) return state
      return go(state, typeof target === 'function' ? target(state) : target)
    }
    case 'choose-problem': {
      const next = { ...state, problem: action.problem }
      /* Only the scene that explains a problem changes. Elsewhere this sets the next scan. */
      return rules[state.scene].problem ? go(next, explained[action.problem]) : next
    }
    case 'choose-answer': {
      const next = { ...state, answer: action.answer }
      /* Before the bank has answered, this only sets what it will say. */
      return rules[state.scene].answers ? go(next, outcomes[action.answer]) : next
    }
    case 'skip-ahead':
      return canSkipAhead(state) ? go(state, action.to) : state
    case 'back': {
      const scene = state.past.at(-1)
      if (!scene) return state
      return { scene, ...choicesFor(scene, state), past: state.past.slice(0, -1) }
    }
    case 'start-again':
      return { ...state, scene: firstScene, past: [] }
  }
}

/** There is only something to wait for when the money was taken. Cash at once takes none. */
export function canSkipAhead(state: FlowState): boolean {
  return state.answer === 'money-taken' && state.scene !== 'home-cash'
}

/** The phone has a weak signal until she moves and the shop opens. */
export function hasWeakSignal({ scene, problem }: FlowState): boolean {
  return problem === 'weak-internet' && (scene === firstScene || scene === 'weak-internet')
}

export function waitOf(scene: Scene): number | undefined {
  return rules[scene].waits
}

function go(state: FlowState, scene: Scene): FlowState {
  if (scene === state.scene) return state
  const choices = choicesFor(scene, state)
  /* Returning to the scene we came from is the same as going back. */
  if (state.past.at(-1) === scene) return { scene, ...choices, past: state.past.slice(0, -1) }
  const past = rules[state.scene].passing ? state.past : [...state.past, state.scene]
  return { scene, ...choices, past }
}

/** Keeps the choices outside the phone in step with the scene. */
function choicesFor(scene: Scene, { problem, answer }: Choices): Choices {
  const { problem: explains, answers } = rules[scene]
  return {
    problem: explains ?? problem,
    answer: !answers || answers.includes(answer) ? answer : answers[0],
  }
}
