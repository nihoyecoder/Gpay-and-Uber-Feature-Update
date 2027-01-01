import { useEffect, useRef } from 'react'
import { MdFastForward, MdReplay } from 'react-icons/md'
import { AmountSum, BottomSheet, Button, PhoneFrame } from '../components'
import { cx } from '../components/shared/cx'
import { Controls } from './Controls'
import { hasWeakSignal } from './flow'
import type { AppEvent } from './flow'
import { useFitInside, useFlow, useIsRealPhone } from './hooks'
import { HomeScreen } from './HomeScreen'
import { PaymentScreen } from './PaymentScreen'
import { ScanScreen } from './ScanScreen'
import {
  controls,
  homeScenes,
  isHomeScene,
  isScanScene,
  paymentScenes,
  payTwice,
  scanScenes,
  sceneText,
} from './wording'
import styles from './Prototype.module.css'

export function Prototype() {
  const [state, dispatch] = useFlow()
  const realPhone = useIsRealPhone()
  const { ref: stageRef, scale } = useFitInside()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const { scene } = state
  const { name, hint, clock } = sceneText(scene)
  const onHome = isHomeScene(scene)
  const sendEvent = (event: AppEvent) => dispatch({ type: 'app', event })

  /* When the button that was tapped is gone, focus moves to the name of the new scene. */
  const lastScene = useRef(scene)
  useEffect(() => {
    if (lastScene.current === scene) return
    lastScene.current = scene
    const active = document.activeElement
    if (!active || active === document.body) titleRef.current?.focus({ preventScroll: true })
  }, [scene])

  /* On a real phone there is nothing around the app, so the next step gets a button inside it. */
  const next = onHome ? homeScenes[scene].content.next : undefined
  const phoneFooter = realPhone && next && (
    <Button
      variant="outlined"
      icon={next === 'skip-ahead' ? MdFastForward : MdReplay}
      label={controls.phoneNext[next]}
      onClick={() =>
        dispatch(next === 'skip-ahead' ? { type: next, to: 'notification' } : { type: next })
      }
    />
  )

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <header className={cx(styles.intro, realPhone && 'sr-only')}>
          <h1>{controls.title}</h1>
          <p role="status" className={styles.hint}>
            <span className="sr-only">{`${name}. `}</span>
            {hint}
          </p>
        </header>

        <main ref={stageRef} className={styles.stage}>
          <div className={styles.phone} style={realPhone ? undefined : { scale }}>
            <PhoneFrame
              time={clock}
              signal={hasWeakSignal(state) ? 'weak' : 'strong'}
              tag={controls.tag}
              background={onHome ? 'tint' : 'plain'}
              onTagClick={realPhone ? () => dialogRef.current?.showModal() : undefined}
            >
              <h2 ref={titleRef} tabIndex={-1} className="sr-only">
                {name}
              </h2>
              {onHome ? (
                <div key="home" className={styles.screen}>
                  <HomeScreen
                    content={homeScenes[scene].content}
                    onEvent={sendEvent}
                    footer={phoneFooter}
                  />
                </div>
              ) : isScanScene(scene) ? (
                <div key="scan" className={styles.screen}>
                  <ScanScreen content={scanScenes[scene].content} onEvent={sendEvent} />
                </div>
              ) : (
                <div key="payment" className={styles.screen}>
                  <PaymentScreen
                    content={paymentScenes[scene].content}
                    onEvent={sendEvent}
                    onBack={scene === 'payment-reopened' ? () => sendEvent('done') : undefined}
                  />
                </div>
              )}
              <BottomSheet
                open={scene === 'pay-twice'}
                onClose={() => sendEvent('close-sheet')}
                title={payTwice.title}
                extra={<AmountSum {...payTwice.sum} />}
                body={payTwice.body}
                closeLabel={payTwice.close}
              >
                <Button label={payTwice.cash} onClick={() => sendEvent('pay-in-cash')} />
                <Button
                  variant="text"
                  label={payTwice.again}
                  onClick={() => sendEvent('pay-again-anyway')}
                />
              </BottomSheet>
            </PhoneFrame>
          </div>
        </main>

        {realPhone ? (
          <dialog ref={dialogRef} className={styles.dialog} aria-label={controls.panel}>
            <Controls
              state={state}
              onAction={(action) => {
                dispatch(action)
                dialogRef.current?.close()
              }}
            />
            <Button
              variant="outlined"
              label={controls.close}
              onClick={() => dialogRef.current?.close()}
            />
          </dialog>
        ) : (
          <aside className={styles.panel} aria-label={controls.panel}>
            <Controls state={state} onAction={dispatch} />
          </aside>
        )}
      </div>
    </div>
  )
}
