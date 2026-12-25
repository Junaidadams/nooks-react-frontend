import clsx from 'clsx'
import { useId } from 'react'

type SwitchProps = {
  label: string
  description?: string
  checked: boolean
  disabled?: boolean
  onChange: (checked: boolean) => void
}

export function Switch({ label, description, checked, disabled, onChange }: SwitchProps) {
  const labelId = useId()

  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p id={labelId} className="font-semibold">
          {label}
        </p>
        {description && <p className="text-sm text-muted">{description}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={clsx(
          'relative h-6 w-11 shrink-0 rounded-md border transition-colors disabled:opacity-50',
          checked ? 'border-delft-blue bg-delft-blue' : 'border-line bg-tint',
        )}
      >
        <span
          className={clsx(
            'absolute top-0.5 size-4 rounded-sm bg-ghost-white shadow-sm transition-all',
            checked ? 'left-6' : 'left-0.5 bg-muted',
          )}
        />
      </button>
    </div>
  )
}
