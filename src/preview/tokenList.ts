/** What the preview page lists. Values are read live from tokens.css. */

export interface ColourToken {
  name: string
  use: string
  /** Shows a contrast check of this text colour on this background. */
  on?: string
}

export const colourGroups: Array<{ title: string; tokens: ColourToken[] }> = [
  {
    title: 'Text',
    tokens: [
      { name: '--color-text', use: 'Main text', on: '--color-surface' },
      { name: '--color-text-muted', use: 'Second-level text', on: '--color-surface-disabled' },
      { name: '--color-text-placeholder', use: 'Search placeholder', on: '--color-surface-tint' },
      { name: '--color-text-on-action', use: 'Text on blue', on: '--color-action' },
      { name: '--color-text-on-inverse', use: 'Text on the dark pill', on: '--color-surface-inverse' },
    ],
  },
  {
    title: 'Surfaces and lines',
    tokens: [
      { name: '--color-surface', use: 'Screens, cards, sheets' },
      { name: '--color-surface-tint', use: 'Home background, search' },
      { name: '--color-surface-pressed', use: 'Pressed plain items' },
      { name: '--color-surface-disabled', use: 'Disabled items' },
      { name: '--color-surface-inverse', use: 'Dark pill' },
      { name: '--color-surface-inverse-pressed', use: 'Dark pill, pressed' },
      { name: '--color-scrim', use: 'Behind a sheet' },
      { name: '--color-line', use: 'Borders and dividers' },
      { name: '--color-line-strong', use: 'Handle, timeline line' },
      { name: '--color-page', use: 'Page around the phone' },
      { name: '--color-device', use: 'Phone glass, Dynamic Island' },
      { name: '--color-device-band', use: 'Phone metal band' },
      { name: '--color-device-band-light', use: 'Light on the metal band' },
    ],
  },
  {
    title: 'Action',
    tokens: [
      { name: '--color-action', use: 'Buttons and links', on: '--color-surface' },
      { name: '--color-action-pressed', use: 'Pressed button, done dot', on: '--color-surface' },
      { name: '--color-action-soft', use: 'Action tile' },
      { name: '--color-action-soft-pressed', use: 'Action tile, pressed' },
      { name: '--color-action-strong', use: 'Icon on action tile', on: '--color-action-soft' },
      { name: '--color-focus', use: 'Focus ring' },
    ],
  },
  {
    title: 'Success',
    tokens: [
      { name: '--color-success-bg', use: 'Background' },
      { name: '--color-success-border', use: 'Border' },
      { name: '--color-success-text', use: 'Text', on: '--color-success-bg' },
      { name: '--color-success-icon', use: 'Icon only' },
    ],
  },
  {
    title: 'Warning',
    tokens: [
      { name: '--color-warning-bg', use: 'Background' },
      { name: '--color-warning-border', use: 'Border' },
      { name: '--color-warning-text', use: 'Text', on: '--color-warning-bg' },
      { name: '--color-warning-icon', use: 'Large sheet icon only' },
      { name: '--color-warning-accent', use: 'Banner stripe and clock' },
    ],
  },
  {
    title: 'Error',
    tokens: [
      { name: '--color-error-bg', use: 'Background' },
      { name: '--color-error-border', use: 'Border' },
      { name: '--color-error-text', use: 'Text', on: '--color-error-bg' },
      { name: '--color-error-icon', use: 'Icon only' },
    ],
  },
  {
    title: 'Avatars',
    tokens: [
      { name: '--color-avatar-violet', use: 'White initials', on: '--color-surface' },
      { name: '--color-avatar-red', use: 'White initials', on: '--color-surface' },
      { name: '--color-avatar-green', use: 'White initials', on: '--color-surface' },
      { name: '--color-avatar-indigo', use: 'White initials', on: '--color-surface' },
    ],
  },
]

export const textStyles = [
  { name: '--text-amount', size: '54 / 60', sample: '480' },
  { name: '--text-currency', size: '32 / 40', sample: '₹' },
  { name: '--text-title', size: '28 / 36 medium', sample: 'Your money is on its way back' },
  { name: '--text-heading', size: '20 / 28', sample: 'People' },
  { name: '--text-heading-strong', size: '20 / 28 medium', sample: '₹960' },
  { name: '--text-body-strong', size: '16 / 24 medium', sample: 'To Kulkarni Medical' },
  { name: '--text-body', size: '16 / 24', sample: 'Payments may take longer than usual' },
  { name: '--text-label', size: '14 / 20 medium', sample: '12 Jan 2027, 11:30 am' },
  { name: '--text-small', size: '14 / 20', sample: 'Your ₹480 is still in your account' },
  { name: '--text-initial-md', size: '28', sample: 'A' },
  { name: '--text-initial-lg', size: '36', sample: 'K' },
]

export const spaces = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((step) => ({
  name: `--space-${step}`,
  size: step * 4,
}))

export const radii = [
  { name: '--radius-md', use: '12, message cards' },
  { name: '--radius-lg', use: '16, bank card, tiles, banner' },
  { name: '--radius-sheet', use: '40, bottom sheet' },
  { name: '--radius-screen', use: '62, inside of the phone' },
  { name: '--radius-device', use: '78, outside of the phone' },
  { name: '--radius-full', use: 'Buttons, search, avatars' },
]

export const shadows = [
  { name: '--shadow-raised', use: 'Search bar' },
  { name: '--shadow-card', use: 'Alert banner' },
  { name: '--shadow-device', use: 'Phone frame' },
]

export const motions = [
  { name: '--motion-fast', use: '200 ms, pressed colours, sheet closing' },
  { name: '--motion-medium', use: '250 ms, new content, folding rows' },
  { name: '--motion-slow', use: '300 ms, sheet and notification opening' },
]

export const fills = [
  { name: '--fill-success', use: 'Success card' },
  { name: '--fill-warning', use: 'Warning card' },
  { name: '--fill-error', use: 'Error card' },
  { name: '--fill-alert', use: 'Alert banner' },
]

/** Shown as plain rows with their live value. */
export const otherTokens = [
  { name: '--font-family', use: 'All text' },
  { name: '--weight-regular', use: 'Body text' },
  { name: '--weight-medium', use: 'Titles, labels, buttons' },
  { name: '--tracking-normal', use: 'Letter spacing, default' },
  { name: '--tracking-caps', use: 'Letter spacing, banner title' },
  { name: '--space-0', use: 'No space' },
  { name: '--border-thin', use: 'Borders, dividers, timeline line' },
  { name: '--border-stripe', use: 'Banner stripe' },
  { name: '--focus-width', use: 'Focus ring' },
  { name: '--focus-offset', use: 'Gap inside the focus ring' },
  { name: '--ease-standard', use: 'Opening and colour changes' },
  { name: '--ease-exit', use: 'Closing' },
  { name: '--size-tap', use: 'Smallest tap area' },
  { name: '--size-control', use: 'Buttons and search' },
  { name: '--size-pill', use: 'Small dark pill' },
  { name: '--size-icon-sm', use: 'Close button, pill icon' },
  { name: '--size-icon-inline', use: 'Icon next to text' },
  { name: '--size-icon-md', use: 'Timeline, status bar' },
  { name: '--size-icon-lg', use: 'Tiles, top bar, search' },
  { name: '--size-icon-xl', use: 'Sheet icon' },
  { name: '--size-avatar-xs', use: 'Bank card' },
  { name: '--size-avatar-sm', use: 'Profile' },
  { name: '--size-avatar-md', use: 'People' },
  { name: '--size-avatar-lg', use: 'Receipt' },
  { name: '--size-halo-sm', use: 'Circle behind the banner icon' },
  { name: '--size-halo-md', use: 'Circle behind a shortcut icon' },
  { name: '--size-halo-lg', use: 'Circle behind the sheet icon' },
  { name: '--size-tile', use: 'Action tile' },
  { name: '--size-tile-column', use: 'Action tile with its label' },
  { name: '--size-shortcut', use: 'Shortcut pill, smallest width' },
  { name: '--size-shortcut-height', use: 'Shortcut pill' },
  { name: '--size-dot', use: 'Timeline dot' },
  { name: '--size-handle-width', use: 'Sheet handle' },
  { name: '--size-handle-height', use: 'Sheet handle' },
  { name: '--size-rule', use: 'Short divider' },
  { name: '--size-safe-top', use: 'Status bar, clear of the Dynamic Island' },
  { name: '--size-safe-bottom', use: 'Clear of the home indicator' },
  { name: '--size-island-width', use: 'Dynamic Island' },
  { name: '--size-island-height', use: 'Dynamic Island' },
  { name: '--size-island-top', use: 'Gap above the Dynamic Island' },
  { name: '--size-indicator-width', use: 'Home indicator' },
  { name: '--size-indicator-height', use: 'Home indicator' },
  { name: '--opacity-inactive', use: 'Pictures and icons of inactive items' },
  { name: '--size-screen-width', use: 'Phone screen' },
  { name: '--size-screen-height', use: 'Phone screen' },
  { name: '--size-bezel', use: 'Phone edge' },
  { name: '--size-sheet-max', use: 'Tallest a sheet can be' },
  { name: '--layer-overlay', use: 'Sheets' },
  { name: '--layer-tag', use: 'Concept demo tag' },
  { name: '--layer-device', use: 'Dynamic Island, home indicator' },
]
