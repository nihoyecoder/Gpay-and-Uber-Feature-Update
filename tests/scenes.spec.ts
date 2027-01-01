/** Checks every scene on its own, opened from its web address. */
import { expect, test } from '@playwright/test'
import { expectScene, open, phone, phoneText, scenes, settled, watchForErrors } from './helpers'

const sizes = [
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
  { width: 390, height: 844 },
]

/** The only dates, times and amounts in the story. */
const allowed = {
  dates: ['Mon, 28 Dec', 'Thu, 31 Dec', 'Sat, 2 Jan', 'Sun, 3 Jan'],
  times: ['6:42 pm', '6:43 pm', '6:44 pm', '10:05 am'],
  amounts: ['₹480', '₹960', '₹100'],
}

/** A UPI payment is called "Paid" only here, after the bank confirmed it. */
const paidScenes = ['paid', 'paid-second-try', 'paid-again']
/** These move on by themselves. Every other scene needs something to tap. */
const waitingScenes = ['finding-shop', 'sending', 'not-confirmed', 'sending-again', 'trying-again']

for (const size of sizes) {
  const onPhone = size.width <= 480

  test.describe(`${size.width} x ${size.height}`, () => {
    test.use({ viewport: size, hasTouch: onPhone, isMobile: onPhone })

    for (const scene of scenes) {
      test(scene, async ({ page }) => {
        const errors = watchForErrors(page)
        await open(page, scene)
        await expectScene(page, scene)

        const text = await phoneText(page)
        expect(text).toContain('Concept demo')
        for (const date of text.match(/[A-Z][a-z]{2}, \d+ [A-Z][a-z]{2}/g) ?? [])
          expect(allowed.dates).toContain(date)
        for (const time of text.match(/\d+:\d+ [ap]m/g) ?? []) expect(allowed.times).toContain(time)
        for (const amount of text.match(/₹[\d,]*\d/g) ?? []) expect(allowed.amounts).toContain(amount)
        expect(/\bPaid\b/.test(text)).toBe(paidScenes.includes(scene))

        const problems = await page.evaluate(() => {
          const found: string[] = []
          const root = document.documentElement
          if (root.scrollHeight > innerHeight || root.scrollWidth > innerWidth)
            found.push('the page scrolls')

          const main = document.querySelector('main')!
          const screen = document.querySelector('main [class*="screen"]')!.getBoundingClientRect()
          const scale = screen.width / (document.querySelector('main [class*="screen"]') as HTMLElement).offsetWidth
          const hardware = [...main.querySelectorAll('[class*="island"], [class*="indicator"]')]
            .map((item) => item.getBoundingClientRect())
            .filter((box) => box.width > 0)

          const scroller = main.querySelector('div[class*="_body_"]')
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
          while (walker.nextNode()) {
            const node = walker.currentNode
            const parent = node.parentElement!
            if (!node.textContent!.trim() || parent.closest('.sr-only, script, style')) continue
            if (!parent.checkVisibility({ visibilityProperty: true })) continue
            const range = document.createRange()
            range.selectNodeContents(node)
            const box = range.getBoundingClientRect()
            if (!box.width) continue
            const label = node.textContent!.trim()

            if (parseFloat(getComputedStyle(parent).fontSize) < 14) found.push(`too small: ${label}`)
            if (!main.contains(parent)) {
              if (box.right > innerWidth || box.left < 0) found.push(`cut off: ${label}`)
              continue
            }
            if (box.left < screen.left - 1 || box.right > screen.right + 1)
              found.push(`past the screen edge: ${label}`)
            /* Text that is scrolled out of view cannot touch the hardware. */
            const clip = scroller?.contains(parent) ? scroller.getBoundingClientRect() : screen
            const top = Math.max(box.top, clip.top)
            const bottom = Math.min(box.bottom, clip.bottom)
            if (bottom <= top) continue
            for (const part of hardware)
              if (box.left < part.right && box.right > part.left && top < part.bottom && bottom > part.top)
                found.push(`under the phone hardware: ${label}`)
          }

          for (const button of main.querySelectorAll('button:not(:disabled)')) {
            if (button.closest('[inert]')) continue
            const box = button.getBoundingClientRect()
            const after = getComputedStyle(button, '::after')
            const height = Math.max(box.height / scale, parseFloat(after.height) || 0)
            if (height < 47.5) found.push(`tap area under 48: ${button.textContent}`)
          }
          return found
        })
        expect(problems).toEqual([])

        /* The main button is in view without scrolling, and there is always a way on. */
        const actions = phone(page).locator('button:not(:disabled)')
        const main = phone(page).getByRole('button', {
          name: /^(Pay ₹480|Pay in cash|Pay in cash instead|Try again|Done|Your ₹480 is back.*|Kulkarni Medical.*)$/,
        })
        if (waitingScenes.includes(scene)) {
          await expect(main).toHaveCount(0)
        } else if (['the-end', 'home-paid', 'home-cash'].includes(scene)) {
          await expect(page.getByRole('button', { name: 'Start again' })).toBeInViewport({ ratio: 0.99 })
        } else {
          expect(await actions.count()).toBeGreaterThan(0)
          await expect(main.last()).toBeInViewport({ ratio: 0.99 })
        }

        /* Transaction IDs stay closed until someone asks. */
        const details = phone(page).getByRole('button', { name: 'Payment details' })
        if ((await details.count()) && scene !== 'pay-twice') {
          await expect(phone(page).getByText('Transaction ID')).toBeHidden()
          await details.click()
          await settled(page)
          await expect(phone(page).getByText('Transaction ID')).toBeVisible()
        }
        expect(errors).toEqual([])
      })
    }
  })
}

test('an unknown scene opens the first one', async ({ page }) => {
  await page.goto('/?scene=nonsense')
  await expectScene(page, 'finding-shop')
})
