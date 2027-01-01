import { useId } from 'react'
import { MdArrowBack, MdReplay } from 'react-icons/md'
import { Button } from '../components'
import { bankAnswers, canSkipAhead, scanProblems } from './flow'
import type { FlowAction, FlowState } from './flow'
import { cx } from '../components/shared/cx'
import { controls, homeScenes, isHomeScene } from './wording'
import styles from './Controls.module.css'

export interface ControlsProps {
  state: FlowState
  onAction: (action: FlowAction) => void
}

/** Everything outside the phone that changes the story. */
export function Controls({ state, onAction }: ControlsProps) {
  const id = useId()
  const canSkip = canSkipAhead(state)
  const canGoBack = state.past.length > 0
  const atEnd = isHomeScene(state.scene) && homeScenes[state.scene].content.next === 'start-again'

  return (
    <div className={styles.controls}>
      <fieldset className={styles.group}>
        <legend className={styles.label}>{controls.scanQuestion}</legend>
        <div className={cx(styles.answers, styles.sideBySide)}>
          {scanProblems.map((problem) => (
            <label key={problem} className={styles.answer}>
              <input
                type="radio"
                name={`${id}-problem`}
                checked={state.problem === problem}
                onChange={() => onAction({ type: 'choose-problem', problem })}
              />
              {controls.problems[problem]}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={styles.label}>{controls.question}</legend>
        <div className={styles.answers}>
          {bankAnswers.map((answer) => (
            <label key={answer} className={styles.answer}>
              <input
                type="radio"
                name={`${id}-answer`}
                checked={state.answer === answer}
                onChange={() => onAction({ type: 'choose-answer', answer })}
              />
              {controls.answers[answer]}
            </label>
          ))}
        </div>
      </fieldset>

      <div role="group" aria-labelledby={`${id}-skip`} className={styles.group}>
        <p className={styles.label}>
          <span id={`${id}-skip`}>{controls.skip}</span>
          {!canSkip && <span className={styles.reason}>{controls.skipOff}</span>}
        </p>
        <div className={styles.row}>
          {controls.days.map(({ to, label }) => (
            <Button
              key={to}
              variant="outlined"
              label={label}
              aria-label={`${controls.skip}: ${label}`}
              aria-disabled={!canSkip}
              onClick={() => onAction({ type: 'skip-ahead', to })}
            />
          ))}
        </div>
      </div>

      <div className={styles.row}>
        <Button
          variant="outlined"
          icon={MdArrowBack}
          label={controls.back}
          aria-disabled={!canGoBack}
          onClick={() => onAction({ type: 'back' })}
        />
        <Button
          variant={atEnd ? 'filled' : 'outlined'}
          icon={MdReplay}
          label={controls.startAgain}
          onClick={() => onAction({ type: 'start-again' })}
        />
      </div>

      <div className={styles.notes}>
        <p>{controls.pinNote}</p>
        <p>{controls.credit}</p>
      </div>
    </div>
  )
}
