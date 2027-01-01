/** Meaning of a message or status. */
export type Tone = 'success' | 'warning' | 'error'

/**
 * Forces a visual state. Only the preview page uses this, to show
 * "pressed" and "focus" without anyone touching the screen.
 */
export interface ForcedState {
  'data-state'?: 'pressed' | 'focus'
}
