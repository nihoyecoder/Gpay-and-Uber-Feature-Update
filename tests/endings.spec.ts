/** Clicks through every ending. */
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { expectScene, open, phoneText, tap, watchForErrors } from './helpers'

/** Picks an answer in the controls outside the phone. */
const pick = (page: Page, answer: string) => page.getByRole('radio', { name: answer }).check()

async function payAndWait(page: Page) {
  await tap(page, 'Try again')
  await expectScene(page, 'qr-scanned')
  await tap(page, 'Pay ₹480')
  await expectScene(page, 'sending')
  await page.clock.runFor(2000)
  await expectScene(page, 'not-confirmed')
  expect(await phoneText(page)).toContain("Don't pay by UPI again Your ₹480 is with the banks.")
  expect(await phoneText(page)).toContain("We'll ask again at 6:43 pm")
  await page.clock.runFor(6000)
}

async function moneyComesBack(page: Page) {
  await page.getByRole('button', { name: 'Skip ahead: 31 Dec' }).click()
  await expectScene(page, 'notification')
  await page.getByRole('button', { name: /^Your ₹480 is back/ }).click()
  await expectScene(page, 'money-back')
  expect(await phoneText(page)).toContain('Thu, 31 Dec 2026, 10:05 am Your ₹480 is back')
  await tap(page, 'Done')
  await expectScene(page, 'the-end')
  expect(await phoneText(page)).not.toContain('₹480')
}

let errors: string[]
test.beforeEach(async ({ page }) => {
  errors = watchForErrors(page)
  await open(page)
  await expectScene(page, 'finding-shop')
  expect(await phoneText(page)).toContain('Finding the shop Your scan worked.')
  await page.clock.runFor(3000)
  await expectScene(page, 'scan-stuck')
})
test.afterEach(() => expect(errors).toEqual([]))

test('main flow: money taken, pays in cash, money comes back', async ({ page }) => {
  await payAndWait(page)
  await expectScene(page, 'money-taken')
  const receipt = await phoneText(page)
  expect(receipt).toContain('Your ₹480 is coming back Your bank must return it by Sat, 2 Jan.')
  expect(receipt).toContain("The shop's bank didn't answer. You did nothing wrong.")

  await tap(page, 'Pay again by UPI')
  await expectScene(page, 'pay-twice')
  await expect(page.getByRole('dialog', { name: 'That makes ₹960' })).toBeVisible()
  await tap(page, 'Pay in cash instead')
  await expectScene(page, 'home-waiting')

  await page.getByRole('button', { name: /₹480 is coming back by Sat, 2 Jan/ }).click()
  await expectScene(page, 'payment-reopened')
  await tap(page, 'Done')
  await expectScene(page, 'home-waiting')

  await moneyComesBack(page)
  await page.getByRole('button', { name: 'Start again' }).click()
  await expectScene(page, 'finding-shop')
})

test('main flow: cash straight away', async ({ page }) => {
  await payAndWait(page)
  await tap(page, 'Pay in cash')
  await expectScene(page, 'home-waiting')
  await moneyComesBack(page)
})

test('she pays again by UPI anyway', async ({ page }) => {
  await payAndWait(page)
  await tap(page, 'Pay again by UPI')
  await tap(page, 'Pay ₹480 again by UPI')
  await expectScene(page, 'sending-again')
  await page.clock.runFor(2000)
  await expectScene(page, 'paid-again')
  const receipt = await phoneText(page)
  expect(receipt).toContain('Paid Mon, 28 Dec 2026, 6:44 pm')
  expect(receipt).toContain(
    'Your first ₹480 is still coming back Your bank must return it by Sat, 2 Jan.',
  )
  await tap(page, 'Done')
  await expectScene(page, 'home-waiting')
  await moneyComesBack(page)
})

test('the refund is late', async ({ page }) => {
  await payAndWait(page)
  await tap(page, 'Pay in cash')
  await page.getByRole('button', { name: 'Skip ahead: 3 Jan' }).click()
  await expectScene(page, 'refund-late')
  const receipt = await phoneText(page)
  expect(receipt).toContain('Sun, 3 Jan 2027')
  expect(receipt).toContain('Your bank owes you ₹100 for each late day.')
  await tap(page, 'Done')
  await expectScene(page, 'home-late')
  await page.getByRole('button', { name: /₹480 is late/ }).click()
  await expectScene(page, 'refund-late')
})

test('it reached the shop', async ({ page }) => {
  await pick(page, 'It reached the shop')
  await payAndWait(page)
  await expectScene(page, 'paid')
  expect(await phoneText(page)).toContain('Paid Mon, 28 Dec 2026, 6:42 pm Kulkarni Medical got')
  await tap(page, 'Done')
  await expectScene(page, 'home-paid')
  await page.getByRole('button', { name: 'Start again' }).click()
  await expectScene(page, 'finding-shop')
})

test('the money never left', async ({ page }) => {
  await pick(page, 'The money never left')
  await payAndWait(page)
  await expectScene(page, 'never-left')
  expect(await phoneText(page)).toContain("Your ₹480 never left It's safe to try again.")
  await tap(page, 'Try again')
  await expectScene(page, 'trying-again')
  await page.clock.runFor(2000)
  await expectScene(page, 'paid-second-try')
  expect(await phoneText(page)).toContain('Paid Mon, 28 Dec 2026, 6:44 pm')
  await tap(page, 'Done')
  await expectScene(page, 'home-paid')
})

test('the bank answer can change after the result', async ({ page }) => {
  await payAndWait(page)
  await expectScene(page, 'money-taken')
  await pick(page, 'It reached the shop')
  await expectScene(page, 'paid')
  await expect(page.getByRole('button', { name: 'Skip ahead: 31 Dec' })).toHaveAttribute(
    'aria-disabled',
    'true',
  )
  await pick(page, 'The money never left')
  await expectScene(page, 'never-left')

  /* Back returns to the receipt before it, and the bank's answer follows. */
  await page.getByRole('button', { name: 'Back', exact: true }).last().click()
  await expectScene(page, 'paid')
  await expect(page.getByRole('radio', { name: 'It reached the shop' })).toBeChecked()
})

test('the scan gets stuck and she pays in cash', async ({ page }) => {
  const screen = await phoneText(page)
  expect(screen).toContain("UPI isn't answering It's not your phone.")
  expect(screen).toContain('No money has left your bank')
  await tap(page, 'Pay in cash')
  await expectScene(page, 'home-cash')
  /* No money was taken, so there is no refund to skip ahead to. */
  await expect(page.getByRole('button', { name: 'Skip ahead: 31 Dec' })).toHaveAttribute(
    'aria-disabled',
    'true',
  )
  await page.getByRole('button', { name: 'Start again' }).click()
  await expectScene(page, 'finding-shop')
})

test('weak internet: she moves, tries again and the shop opens', async ({ page }) => {
  await pick(page, 'Weak internet')
  await expectScene(page, 'weak-internet')
  const screen = await phoneText(page)
  expect(screen).toContain('Your internet is weak Move closer to the door, then try again.')
  expect(screen).toContain('No money has left your bank')
  /* The two causes give opposite advice, so they must never mix. */
  expect(screen).not.toContain("It's not your phone")
  expect(screen).not.toContain('Internet connected')
  await payAndWait(page)
  await expectScene(page, 'money-taken')
})

test('weak internet: the choice stays after starting again', async ({ page }) => {
  await pick(page, 'Weak internet')
  await tap(page, 'Pay in cash')
  await expectScene(page, 'home-cash')
  await page.getByRole('button', { name: 'Start again' }).click()
  await expectScene(page, 'finding-shop')
  await page.clock.runFor(3000)
  await expectScene(page, 'weak-internet')
  await pick(page, 'UPI is down')
  await expectScene(page, 'scan-stuck')

  /* Back returns to the screen before it, and the choice follows. */
  await page.getByRole('complementary').getByRole('button', { name: 'Back' }).click()
  await expectScene(page, 'weak-internet')
  await expect(page.getByRole('radio', { name: 'Weak internet' })).toBeChecked()
})

test('the scan problem can be picked before and after the stuck screen', async ({ page }) => {
  await page.getByRole('button', { name: 'Start again' }).click()
  await pick(page, 'Weak internet')
  await expectScene(page, 'finding-shop')
  await page.clock.runFor(3000)
  await expectScene(page, 'weak-internet')
  await tap(page, 'Try again')
  await pick(page, 'UPI is down')
  /* The shop is already open, so this only changes the next scan. */
  await expectScene(page, 'qr-scanned')
})
