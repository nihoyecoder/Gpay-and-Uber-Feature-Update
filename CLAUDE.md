# Payments concept demo

A portfolio prototype about UPI payments that fail or get stuck. The owner is a
product designer. Explain changes in plain words.

The token list, component list and measurements are in `DESIGN_SYSTEM.md`.

## Commands

- `npm run dev` opens the prototype at http://localhost:5173 and the design system
  preview at http://localhost:5173/design-system.html
- `npm run build` checks types and builds. It must pass before you stop.
- `npm run lint` runs the linter.
- `npm test` clicks through every ending in a browser. The first time on a new
  computer, run `npx playwright install chromium`.

## Prototype

- `src/prototype/flow.ts` is the state machine: scenes, where taps lead, waits.
  Scene names are also web addresses, such as `/?scene=money-taken`.
- `src/prototype/wording.ts` has every word. Amounts, dates and times come from the
  story facts at the top, so change them only there.
- Never say "Paid" for a UPI payment until the bank confirms it.
- No silent loading. After about 3 seconds, say what is wrong, whether money has
  left, and what to do next.
- Only the money message has a coloured background. Nothing people read is under 14 px.
- Movement takes 200 to 300 ms and only shows what changed.

## Stack

- Vite, React, TypeScript, plain CSS variables and CSS Modules.
- No UI library. No Tailwind.
- One icon set: Material Design icons, from `react-icons/md` only.
- Font: Roboto, installed with `@fontsource/roboto` (weights 400 and 500).

## Rules

Scope
- Build only what was asked. Do not add screens or flows until they are requested.
- The four images in `reference/` are the only visual source. Study the interface
  inside the phones and the enlarged banner. Ignore the case study artwork.
- Do not measure from `3-money-taken.png` (tilted phone). Do not sample colours
  from the dimmed area in `4-pay-twice.png`.
- If the screenshots do not show something, choose the simplest option and tell
  the owner.

Content
- No Google Pay, UPI or bank logos. No photos of people. Use initials.
- Do not copy the case study's artwork or captions.
- PhoneFrame always shows the small "Concept demo" tag.
- Sample story: Ria pays ₹480 to Kulkarni Medical from Bank ••••2020 on Mon, 28 Dec
  2026 at 6:42 pm. Her bank must return it by Sat, 2 Jan 2027. Use made-up bank names
  ("Sample Bank", "Demo Bank") and made-up IDs.

Components
- Use tokens only. No fixed colours or sizes inside `src/components`. If a value
  is missing, add a token to `src/styles/tokens.css` first.
- Name colours by job, not by shade.
- Pass all text in as props, including labels for screen readers.
- Include default, pressed, focus and disabled states where they apply. The
  preview forces a state with `data-state="pressed"` or `data-state="focus"`.
- Tap areas are at least 48 px. Spacing follows a 4 px grid.
- Text contrast is at least 4.5:1. The `-icon` and `-accent` colours fail this
  on purpose, so never use them for text.
- Everything works with a keyboard and a screen reader, and respects reduced motion.
- Add every new token, component and state to the preview page and to
  `DESIGN_SYSTEM.md`.

Before you stop
- Run `npm test`.
- Check the prototype at 1440 × 900, 1280 × 720 and 390 × 844.
- If a component changed, check the preview page at 393 px and at desktop width.
- Check for fixed values. This should print only the one screen-width breakpoint:
  `grep -rnE '#[0-9a-fA-F]{3,8}\b|\b[0-9.]+(px|rem|em|ms)\b|rgb' src/components --include='*.css' | grep -v '/\*'`
