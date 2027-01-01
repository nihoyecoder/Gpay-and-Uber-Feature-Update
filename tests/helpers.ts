import { expect } from '@playwright/test'
import type { Page } from '@playwright/test'

export const scenes = [
  'finding-shop',
  'scan-stuck',
  'weak-internet',
  'home-cash',
  'qr-scanned',
  'sending',
  'not-confirmed',
  'money-taken',
  'pay-twice',
  'home-waiting',
  'payment-reopened',
  'notification',
  'money-back',
  'the-end',
  'sending-again',
  'paid-again',
  'refund-late',
  'home-late',
  'paid',
  'home-paid',
  'never-left',
  'trying-again',
  'paid-second-try',
] as const

export type SceneName = (typeof scenes)[number]

/** Collects console errors and page errors. Check it at the end of a test. */
export function watchForErrors(page: Page): string[] {
  const errors: string[] = []
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))
  return errors
}

/** Opens a scene with a stopped clock, so timed scenes wait until we move time on. */
export async function open(page: Page, scene?: SceneName) {
  await page.clock.install()
  await page.goto(scene ? `/?scene=${scene}` : '/')
  await page.evaluate(() => document.fonts.ready)
  await settled(page)
}

/** Waits for every animation that ends. */
export async function settled(page: Page) {
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((animation) => animation.finished.catch(() => {}))),
  )
}

export async function expectScene(page: Page, scene: SceneName) {
  await expect(page).toHaveURL(new RegExp(`[?&]scene=${scene}(&|$)`))
  await settled(page)
}

export const phone = (page: Page) => page.getByRole('main')

export async function tap(page: Page, name: string) {
  await phone(page).getByRole('button', { name, exact: true }).click()
}

/** The words inside the phone, with ordinary spaces. */
export async function phoneText(page: Page): Promise<string> {
  const text = await phone(page).innerText()
  return text.replace(/\s+/g, ' ')
}
