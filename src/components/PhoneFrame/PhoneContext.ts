import { createContext } from 'react'

export interface PhoneContextValue {
  /** Where sheets are drawn, on top of the screen. Null until it is ready. */
  overlay: HTMLElement | null
  /** Turns the screen behind a sheet off for keyboard and screen readers. */
  setScreenInert: (inert: boolean) => void
}

/** Undefined when a component is used outside a PhoneFrame. */
export const PhoneContext = createContext<PhoneContextValue | undefined>(undefined)
