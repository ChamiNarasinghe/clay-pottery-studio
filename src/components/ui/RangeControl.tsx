import { useId } from 'react'

interface RangeControlProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
}

export function RangeControl({ label, value, min, max, step = 0.05, onChange }: RangeControlProps) {
  const id = useId()

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={id} className="text-xs font-medium">
          {label}
        </label>

        <span className="text-muted text-xs tabular-nums">{value.toFixed(2)}</span>
      </div>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="clay-range w-full"
      />
    </div>
  )
}
