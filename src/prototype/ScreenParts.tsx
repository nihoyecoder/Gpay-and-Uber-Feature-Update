import { Appear, Button, Timeline, TimelineStep } from '../components'
import type { AppEvent } from './flow'
import { stepStates } from './wording'
import type { ButtonWording, StepWording } from './wording'
import styles from './screens.module.css'

/** The buttons at the bottom. The first one is blue. */
export function Buttons({
  buttons,
  onEvent,
}: {
  buttons: ButtonWording[]
  onEvent: (event: AppEvent) => void
}) {
  return (
    <Appear id={buttons.map(({ label }) => label).join()}>
      <div className={styles.buttons}>
        {buttons.map(({ label, event }, index) => (
          <Button
            key={event}
            variant={index === 0 ? 'filled' : 'outlined'}
            label={label}
            onClick={() => onEvent(event)}
          />
        ))}
      </div>
    </Appear>
  )
}

export function Steps({ label, steps }: { label: string; steps: StepWording[] }) {
  return (
    <Timeline label={label}>
      {steps.map((step) => (
        <TimelineStep key={step.title} {...step} stateLabel={stepStates[step.state]} />
      ))}
    </Timeline>
  )
}
