/** Keyboard only, reduced motion, real waits, and the app on a real phone. */
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { expectScene, open, phone, tap, watchForErrors } from './helpers'

/** Presses Tab until the button with this name has focus, then checks its focus ring. */
async function tabTo(page: Page, name: RegExp) {
  for (let presses = 0; presses < 25; presses++) {
    await page.keyboard.press('Tab')
    const { label, ring } = await page.evaluate(() => {
      const item = document.activeElement as HTMLElement
      const shown = item.matches('input') ? item.closest('label')! : item
      return {
        label: item.getAttribute('aria-label') ?? shown.innerText,
        ring: getComputedStyle(shown).outlineStyle !== 'none',
      }
    })
    if (!name.test(label.replace(/\s+/g, ' ').trim())) continue
    expect(ring, `focus ring on ${label}`).toBe(true)
    return
  }
  throw new Error(`Tab never reached ${name}`)
}

test('the main flow works with only a keyboard', async ({ page }) => {
  const errors = watchForErrors(page)
  await open(page)
  await page.clock.runFor(3000)
  await expectScene(page, 'scan-stuck')
  await tabTo(page, /^Try again$/)
  await page.keyboard.press('Enter')
  await expectScene(page, 'qr-scanned')
  await tabTo(page, /^Pay ₹480$/)
  await page.keyboard.press('Enter')
  await expectScene(page, 'sending')
  await expect(phone(page).getByRole('heading', { name: 'Sending' })).toBeFocused()
  await page.clock.runFor(2000)
  await expectScene(page, 'not-confirmed')
  await page.clock.runFor(6000)
  await expectScene(page, 'money-taken')

  /* The sheet takes focus, keeps it, and gives it back. */
  await tabTo(page, /^Pay again by UPI$/)
  await page.keyboard.press('Enter')
  await expectScene(page, 'pay-twice')
  await expect(page.getByRole('heading', { name: 'That makes ₹960' })).toBeFocused()
  for (let presses = 0; presses < 7; presses++) {
    await page.keyboard.press('Tab')
    expect(await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]'))).toBe(true)
  }
  await page.keyboard.press('Escape')
  await expectScene(page, 'money-taken')
  await expect(phone(page).getByRole('button', { name: 'Pay again by UPI' })).toBeFocused()

  await page.keyboard.press('Enter')
  await tabTo(page, /^Pay in cash instead$/)
  await page.keyboard.press('Space')
  await expectScene(page, 'home-waiting')
  await tabTo(page, /^Kulkarni Medical/i)
  await page.keyboard.press('Enter')
  await expectScene(page, 'payment-reopened')
  await tabTo(page, /^Done$/)
  await page.keyboard.press('Enter')
  await expectScene(page, 'home-waiting')
  await tabTo(page, /^Skip ahead: 31 Dec$/)
  await page.keyboard.press('Enter')
  await expectScene(page, 'notification')
  await page.keyboard.press('Shift+Tab')
  await tabTo(page, /^Money was taken$/)
  await page.reload()
  await tabTo(page, /^Your ₹480 is back/)
  await page.keyboard.press('Enter')
  await expectScene(page, 'money-back')
  await tabTo(page, /^Done$/)
  await page.keyboard.press('Enter')
  await expectScene(page, 'the-end')
  await tabTo(page, /^Start again$/)
  await page.keyboard.press('Enter')
  await expectScene(page, 'finding-shop')
  expect(errors).toEqual([])
})

test('arrow keys change what the bank says', async ({ page }) => {
  await open(page, 'money-taken')
  await tabTo(page, /^Money was taken$/)
  await page.keyboard.press('ArrowDown')
  await expectScene(page, 'paid')
  await page.keyboard.press('ArrowDown')
  await expectScene(page, 'never-left')
  await expect(page.getByRole('radio', { name: 'The money never left' })).toBeFocused()
})

test('Back walks to the start from a linked scene', async ({ page }) => {
  await open(page, 'money-back')
  const back = page.getByRole('complementary').getByRole('button', { name: 'Back' })
  const earlier = [
    'notification',
    'home-waiting',
    'money-taken',
    'not-confirmed',
    'qr-scanned',
    'scan-stuck',
    'finding-shop',
  ] as const
  for (const scene of earlier) {
    await back.click()
    await expectScene(page, scene)
  }
  await expect(back).toHaveAttribute('aria-disabled', 'true')
})

test('the waits really pass on their own', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveURL(/scene=scan-stuck/, { timeout: 5000 })
  await tap(page, 'Try again')
  await tap(page, 'Pay ₹480')
  await expect(page).toHaveURL(/scene=not-confirmed/, { timeout: 4000 })
  await expect(page).toHaveURL(/scene=money-taken/, { timeout: 8000 })
})

test('reduced motion removes the movement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await open(page, 'money-taken')
  await tap(page, 'Pay again by UPI')
  const longest = await page.evaluate(() =>
    Math.max(
      0,
      ...document.getAnimations().map((item) => Number(item.effect?.getTiming().duration ?? 0)),
    ),
  )
  expect(longest).toBeLessThanOrEqual(1)
  await expectScene(page, 'pay-twice')
})

test.describe('on a real phone', () => {
  test.use({ viewport: { width: 390, height: 664 }, hasTouch: true, isMobile: true })

  test('the app fills the screen and never gets stuck', async ({ page }) => {
    const errors = watchForErrors(page)
    await open(page)
    const screen = await phone(page).locator('[class*="screen"]').first().boundingBox()
    expect(screen).toEqual({ x: 0, y: 0, width: 390, height: 664 })
    await expect(phone(page).locator('[class*="island"]')).toBeHidden()

    /* The controls live behind the Concept demo tag. */
    await tap(page, 'Concept demo')
    const panel = page.getByRole('dialog', { name: 'Demo controls' })
    await expect(panel).toContainText('In the real app, Ria enters her PIN after tapping Pay.')
    await expect(panel).toContainText('not affiliated with Google')
    await panel.getByRole('button', { name: 'Close' }).click()
    await expect(panel).toBeHidden()

    await page.clock.runFor(3000)
    await tap(page, 'Try again')
    await tap(page, 'Pay ₹480')
    await page.clock.runFor(2000)
    await expectScene(page, 'not-confirmed')
    await page.clock.runFor(6000)
    await tap(page, 'Pay in cash')
    await tap(page, 'Skip ahead to 31 Dec')
    await page.getByRole('button', { name: /^Your ₹480 is back/ }).click()
    await tap(page, 'Done')
    await tap(page, 'Start again')
    await expectScene(page, 'finding-shop')

    await tap(page, 'Concept demo')
    await panel.getByRole('button', { name: 'Skip ahead: 3 Jan' }).click()
    await expectScene(page, 'refund-late')
    await expect(panel).toBeHidden()
    expect(errors).toEqual([])
  })
})
