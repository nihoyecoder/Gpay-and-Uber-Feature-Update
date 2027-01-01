import { useEffect, useLayoutEffect, useReducer, useRef, useState, useSyncExternalStore } from 'react'
import type { ActionDispatch } from 'react'
import { firstScene, flowReducer, isScene, openScene, waitOf } from './flow'
import type { FlowAction, FlowState } from './flow'

/** Runs the flow, moves on after each wait, and keeps the web address in step. */
export function useFlow(): [FlowState, ActionDispatch<[FlowAction]>] {
  const [state, dispatch] = useReducer(flowReducer, null, sceneFromAddress)
  const { scene } = state

  useEffect(() => {
    const wait = waitOf(scene)
    if (wait === undefined) return
    const timer = setTimeout(() => dispatch({ type: 'app', event: 'wait-is-over' }), wait)
    return () => clearTimeout(timer)
  }, [scene])

  useEffect(() => {
    const address = new URL(window.location.href)
    address.searchParams.set('scene', scene)
    window.history.replaceState(null, '', address)
  }, [scene])

  return [state, dispatch]
}

/** For example ?scene=money-taken. An unknown name opens the first scene. */
function sceneFromAddress(): FlowState {
  const name = new URLSearchParams(window.location.search).get('scene')
  return openScene(isScene(name) ? name : firstScene)
}

/** Shrinks its first child until it fits. Never makes it larger than real size. */
export function useFitInside() {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useLayoutEffect(() => {
    const area = ref.current
    const content = area?.firstElementChild
    if (!area || !(content instanceof HTMLElement)) return
    const fit = () =>
      setScale(
        Math.min(
          1,
          area.clientHeight / content.offsetHeight,
          area.clientWidth / content.offsetWidth,
        ),
      )
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(area)
    return () => observer.disconnect()
  }, [])

  return { ref, scale }
}

/** The same rule as in PhoneFrame.module.css. */
const REAL_PHONE = '(max-width: 480px), (max-height: 480px) and (pointer: coarse)'

function watchScreen(onChange: () => void) {
  const query = window.matchMedia(REAL_PHONE)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function useIsRealPhone(): boolean {
  return useSyncExternalStore(watchScreen, () => window.matchMedia(REAL_PHONE).matches)
}
