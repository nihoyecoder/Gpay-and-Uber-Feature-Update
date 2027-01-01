# Design system

Built from the interface inside four reference screenshots. See it with
`npm run dev`, then open http://localhost:5173/design-system.html. The prototype that
uses it is at http://localhost:5173.

- Tokens: `src/styles/tokens.css`
- Components: `src/components` (import from `src/components/index.ts`)
- Preview page: `src/preview`

**Measured** means read from the image files with a script. **Estimated** means
judged, corrected, or chosen because the screenshots do not show it.

| Image | Phone width in the image | Scale to 393 |
| --- | --- | --- |
| 1-home | 322 px | 1.220 |
| 2-not-debited | 215 px | 1.828 |
| 3-money-taken | tilted, not used for sizes | none |
| 4-pay-twice | 340 px | 1.156 |

The phone is now an iPhone 18 Pro, 402 points wide. That is 2% wider than 393, so the
component sizes below did not change.

## Colour

| Token (`--color-…`) | Value | Use | Source |
| --- | --- | --- | --- |
| text | #0B0D10 | Main text | Measured, image 1 |
| text-muted | #505458 | Second-level text | Measured, image 4 |
| text-placeholder | #676C71 | Search placeholder | Adjusted, see below |
| text-on-action, text-on-inverse | #FFFFFF | Text on blue and black | Measured |
| surface | #FFFFFF | Screens, cards, sheets | Measured |
| surface-tint | #F2F8FE | Home background, search | Measured, image 1 |
| surface-pressed, surface-disabled | #E1E3E6 | Pressed and disabled | Estimated |
| surface-inverse | #080A0E | Dark pill | Measured, image 1 |
| surface-inverse-pressed | #505458 | Dark pill, pressed | Estimated |
| scrim | black at 50% | Behind a sheet | Estimated |
| line | #E1E3E6 | Borders, dividers | Estimated, corrected for blur |
| line-strong | #C6C9CD | Handle, timeline line, upcoming dot | Measured, image 3 dot |
| action | #1973E8 | Buttons, links | Measured, image 4 |
| action-pressed | #115DC4 | Pressed button, done dot | Measured, image 2 dot |
| action-soft | #D2E2FC | Action tile | Measured, image 1 |
| action-soft-pressed | #B4CDF7 | Action tile, pressed | Estimated |
| action-strong | #18488A | Icon on action tile | Measured, image 1 |
| focus | #18488A | Focus ring | Estimated |
| success-bg | #E8F3EA | Background | Measured, image 2 |
| success-border | #D4EAD7 | Border | Estimated, corrected for blur |
| success-text | #1F7A38 | Text | Adjusted, see below |
| success-icon | #2E8946 | Icons only | Measured, image 2 |
| warning-bg | #FFF6D8 | Background | Measured, image 4 |
| warning-border | #FFEFBC | Border | Measured, image 1 |
| warning-text | #86610C | Text | Measured, image 3 icon |
| warning-icon | #CC9E07 | Large sheet icon only | Measured, image 4 |
| warning-accent | #FDC80F | Banner stripe and clock | Measured, image 1 |
| error-bg | #FDF0EC | Background | Measured, image 2 |
| error-border | #F8D5C3 | Border | Estimated, corrected for blur |
| error-text | #C5361F | Text | Adjusted, see below |
| error-icon | #EE5E4E | Icons only | Measured, image 2 |
| avatar-violet, -red, -green, -indigo | #AB46BC, #C14243, #194D33, #5474BC | Initials | Measured, image 1 |
| device | #000000 | Phone glass, Dynamic Island | Measured |
| device-band, device-band-light | #1F2023, #6A6C71 | Metal band of the phone | Estimated |
| page | #EDF0F4 | Page around the phone | Estimated |

Fills (`--fill-success`, `-warning`, `-error`, `-alert`) fade from the status
colour to white, as the cards do. The fade shapes are estimated.

### Colours changed for contrast

Text needs at least 4.5:1. These sampled colours failed, so they are darker here.

| Where | Sampled | Contrast | Now | Contrast |
| --- | --- | --- | --- | --- |
| Search placeholder | #B9BBBC | 1.8 | #676C71 | 5.0 |
| Success text | #4A9C60 | 3.0 | #1F7A38 | 4.7 |
| Error text | #F07E6F | 2.7 | #C5361F | 4.8 |
| Warning title | #977630 | 3.9 | #86610C | 5.2 |
| Orange shortcut value | #BE5E45 | 4.3 | uses error-text | 5.4 |

The sampled text colours are also a little lighter than the real ones, because
small text is blurred in the screenshots.

## Type

Roboto, regular 400 and medium 500. The screenshots use a different, slightly
wider font, so all sizes are estimated from letter height.

| Token (`--text-…`) | Size / line | Weight | Use |
| --- | --- | --- | --- |
| amount | 54 / 60 | 400 | Receipt amount |
| currency | 32 / 40 | 400 | ₹ next to the amount |
| title | 28 / 36 | 500 | Sheet title |
| heading | 20 / 28 | 400 | Section heading, such as People |
| heading-strong | 20 / 28 | 500 | Total in a sum, hint outside the phone |
| body-strong | 16 / 24 | 500 | Buttons, receipt title, time |
| body | 16 / 24 | 400 | Body, search, bank card, timeline |
| label | 14 / 20 | 500 | Status, card titles, tiles, values, tag |
| small | 14 / 20 | 400 | Message card body, times, labels, names |
| initial-md, initial-lg | 28, 36 | 400 | Avatar initials |

`--tracking-caps` spaces out the banner title. Nothing is smaller than 14, so the
earlier 13 and 11 px styles are gone.

## Spacing, corners, sizes

Spacing tokens are `--space-0` to `--space-12`: the number times 4 px.

| What | Measured | Used |
| --- | --- | --- |
| Side margin | 15 | 16 |
| Message card padding, gap between cards | 16.5, 12.8 | 16, 12 |
| Button height, gap between buttons | 48, 12 | 48, 12 |
| Action tile | 62 × 60 | 60 |
| Shortcut pill | 137 × 59 | 136 × 60 |
| People avatar, receipt avatar, profile avatar | 52, 72, 32 | 52, 72, 32 |
| Bank avatar | 22 | 24 |
| Status bar, top bar | 44, 45 | 62 for the iPhone 18 Pro, 48 |
| Timeline step height | 73 | 72 |
| Detail row spacing | 62 | 64 |
| Sheet handle | 85 × 5 | 84 × 4 |
| Sheet icon circle | 80 | 80 |
| Search bar height | 44 | 48, for the tap area |
| Phone edge | 10 to 11.5 | 16 for the iPhone 18 Pro |

| Token (`--radius-…`) | Value | Source |
| --- | --- | --- |
| md | 12, message cards | Estimated |
| lg | 16, bank card, tiles, banner | Measured 14.6 to 16.6 |
| sheet | 40 | Measured 41.6 |
| screen, device | 62, 78 | iPhone 18 Pro, see below |
| full | Buttons, search, avatars | Measured |

Shadows (`--shadow-raised`, `-card`, `-device`) are estimated. Motion is
`--motion-fast` 200 ms, `-medium` 250 ms and `-slow` 300 ms. It drops to 1 ms when
the person has reduced motion turned on.

Inactive items use `--opacity-inactive` 45% on pictures and icons. Their words stay
fully readable.

The banner is enlarged in image 1. Its sizes assume it is 361 px wide in the app,
so they are all estimated.

## iPhone 18 Pro

All values are in points. Apple does not publish the Dynamic Island size, so it comes
from a developer who read it from Apple's own simulator.

| What | Value | Source |
| --- | --- | --- |
| Screen | 402 × 874 | [screens.guide](https://screens.guide/devices/iphone-18-pro) |
| Body | 71.9 × 150.0 mm, which is 434 × 906 | [Apple](https://support.apple.com/148590) |
| Edge around the screen | 16 | Body minus screen |
| Dynamic Island | 94.67 × 36.67, 14 from the top (17 Pro: 125 wide) | [simee, read on iOS 27.2](https://github.com/auto-mobile-oss/simee/blob/main/crates/sim-core/src/ios_display.rs) |
| Clear space, top and bottom | 62, 34 | screens.guide and simee |
| Screen corner | 62 | screens.guide |
| Home indicator, side buttons, metal band | 144 × 5, drawn by eye | Estimated |

## Components

| Component | Props to know | States |
| --- | --- | --- |
| Button | `label`, `variant` filled, outlined, text, pill, `icon` | Default, pressed, focus, disabled |
| IconButton | `icon`, `label`, `size` | Default, pressed, focus, disabled |
| Avatar | `initials`, `tone`, `size` xs, sm, md, lg | None |
| StatusLabel | `tone`, `label` | Neutral, success, warning, error |
| Divider | `length` full, short | None |
| Appear | `id`. Makes room for new content and fades it in | None |
| SearchBar | `label`, `placeholder`, input props | Default, filled in, pressed, focus, disabled |
| AlertBanner | `title`, `body`, `icon`, and `action` or `onClick` | Button states, no button, tappable, pressed, focus |
| ActionTile | `icon`, `label` | Default, pressed, focus, disabled |
| ShortcutPill | `icon`, `label`, `value`, `valueTone` | Default, attention, pressed, focus, disabled |
| PersonItem | `name`, `initials`, `tone`, `kind` person, more | Default, pressed, focus, disabled |
| Notification | `icon`, `title`, `body`, `time` | Default, pressed, focus |
| IconHeader | `icon`, `title`, `body`. For a screen with no payment yet | None |
| ReceiptHeader | `title`, `subtitle`, `currency`, `amount`, `status`, `dateTime` | Before paying, neutral, success, warning, error |
| MessageCard | `tone`, `title`, `body`, `dismiss` | Success, warning, error, close button states |
| BankCard | `title`, `spokenTitle`, `initials`, `defaultOpen`, `details` | Open, closed, nothing to open, pressed, focus |
| Timeline | `label`, TimelineStep children | None |
| TimelineStep | `state`, `title`, `meta`, `stateLabel` | Done, current, waiting, upcoming, failed |
| DetailRow | `label`, `value`, `spokenValue`. Goes inside `DetailList` | None |
| AmountSum | `parts`, `total`, `spoken` | None |
| PhoneFrame | `time`, `signal`, `tag`, `onTagClick`, `background` plain, tint | Frame hides on a real phone |
| Screen | `top`, `footer`, `contentId`. The footer always stays in view | With and without buttons |
| StatusBar | `time`, `signal` strong, weak | Strong, weak signal |
| TopBar | `back`, `actions`. Without `onClick` they are inactive | From IconButton |
| BottomSheet | `open`, `onClose`, `title`, `extra`, `body`, `tone`, `closeLabel` | Open, closed, handle states |

`BottomSheetPanel` is the look of the sheet without its behaviour. Only the
preview page needs it.

BottomSheet closes with Escape, the handle, or a tap outside. Focus moves to the
title, stays inside, then returns to the button that opened it. It blocks the phone
only, so the controls outside still work.

## Decisions the screenshots do not show

- **Pressed, focus and disabled looks.** Pressed is a darker or grey fill. Focus is
  a dark blue ring. A disabled button
  is grey with readable text. Other inactive items fade.
- **Failed timeline step.** A red cross with a red title.
- **Red cross on the error card.** Treated as a close button, and optional.
- **Success and error sheets.** Same layout as the warning sheet, new colours.
- **Sheet handle.** Also works as a close button.
- **Shortcut icons.** One blue, instead of small multicolour drawings.
- **Dark pill.** 32 px tall, larger than the scaled 22 px, with a 48 px tap area.
- **People "more" button.** Has a label, because the screenshot cuts that part off.
- **Concept demo tag.** Sits in the row under the status bar, clear of the Dynamic
  Island. On a real phone it is a button that opens the demo controls.
- **Real phones.** The frame, status bar and Dynamic Island hide, and the app fills
  the screen.
- **Loading after the scan.** A blue icon circle the size of the sheet's, a title and
  one line. After 3 seconds it says what is wrong.
- **Two causes, two screens.** UPI is down: stay where you are. Weak internet: move
  closer to the door. Same layout, different words.
- **Weak signal.** One dark bar over faded bars, and no Wi-Fi icon.
- **Waiting step and Sending label.** An amber clock and a grey dotted circle.
- **Loan advert on the home screen.** Not built, because it was not in the list.

## Known limits

- Roboto has no Hindi or other Indian scripts. Those would fall back to the
  device's own font, so add a matching font before translating.
- There is no dark mode and no swipe to close the sheet.
