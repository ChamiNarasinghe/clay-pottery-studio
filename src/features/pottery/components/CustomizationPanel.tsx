import { Check } from 'lucide-react'

import { RangeControl } from '@/components/ui/RangeControl'
import { cn } from '@/lib/cn'

import { ceramicColors } from '../presets/colors'
import { usePotteryStore } from '../store/use-pottery-store'
import type { LightingPreset, PotteryDimensions, PotteryMaterial } from '../types/pottery'

const dimensionControls: {
  key: keyof PotteryDimensions
  label: string
  min: number
  max: number
}[] = [
  { key: 'height', label: 'Height', min: 0.6, max: 3.5 },
  { key: 'width', label: 'Width', min: 0.4, max: 1.8 },
  { key: 'neck', label: 'Opening', min: 0.2, max: 1.6 },
  { key: 'base', label: 'Base', min: 0.2, max: 1.4 },
  { key: 'curvature', label: 'Curvature', min: 0, max: 1 },
]

export function CustomizationPanel() {
  const design = usePotteryStore((state) => state.design)
  const setDimension = usePotteryStore((state) => state.setDimension)
  const setColor = usePotteryStore((state) => state.setColor)
  const setMaterial = usePotteryStore((state) => state.setMaterial)
  const setLighting = usePotteryStore((state) => state.setLighting)

  return (
    <aside
      aria-labelledby="customization-title"
      className="studio-panel border-border bg-surface min-w-0 rounded-2xl border p-5"
    >
      <p className="text-muted text-[10px] tracking-[0.2em] uppercase">02 — Refine</p>

      <h2 id="customization-title" className="font-display mt-2 text-3xl font-semibold">
        Customize
      </h2>

      <p className="text-muted mt-2 text-xs">Give your creation its own character.</p>

      <section className="mt-6">
        <h3 className="mb-4 text-xs font-semibold tracking-widest uppercase">Dimensions</h3>

        <div className="space-y-4">
          {dimensionControls.map((control) => (
            <RangeControl
              key={control.key}
              label={control.label}
              min={control.min}
              max={control.max}
              value={design.dimensions[control.key]}
              onChange={(value) => setDimension(control.key, value)}
            />
          ))}
        </div>
      </section>

      <section className="border-border mt-6 border-t pt-5">
        <h3 className="mb-4 text-xs font-semibold tracking-widest uppercase">Clay colour</h3>

        <div role="group" aria-label="Clay colour" className="grid max-w-[320px] grid-cols-4 gap-3">
          {ceramicColors.map((color) => (
            <button
              key={color.value}
              type="button"
              title={color.name}
              aria-label={color.name}
              aria-pressed={design.color === color.value}
              onClick={() => setColor(color.value)}
              style={{ backgroundColor: color.value }}
              className={cn(
                'border-border flex aspect-square w-full max-w-16 items-center justify-center justify-self-center rounded-full border transition-transform hover:scale-105 motion-reduce:transform-none',
                design.color === color.value && 'ring-primary ring-2 ring-offset-2',
              )}
            >
              {design.color === color.value && (
                <Check
                  size={16}
                  aria-hidden="true"
                  className="text-white drop-shadow-[0_1px_2px_#302b26]"
                />
              )}
            </button>
          ))}
        </div>

        <p className="text-muted mt-3 text-xs">
          {ceramicColors.find((color) => color.value === design.color)?.name}
        </p>
      </section>

      <section className="border-border mt-6 border-t pt-5">
        <label
          htmlFor="material"
          className="mb-3 block text-xs font-semibold tracking-widest uppercase"
        >
          Material finish
        </label>

        <select
          id="material"
          value={design.material}
          onChange={(event) => setMaterial(event.target.value as PotteryMaterial)}
          className="border-border bg-ivory w-full rounded-lg border p-3 text-sm"
        >
          <option value="matte">Matte ceramic</option>
          <option value="glazed">Glazed ceramic</option>
          <option value="natural">Natural clay</option>
        </select>
      </section>

      <section className="border-border mt-5 border-t pt-5">
        <label
          htmlFor="lighting"
          className="mb-3 block text-xs font-semibold tracking-widest uppercase"
        >
          Studio lighting
        </label>

        <select
          id="lighting"
          value={design.lighting}
          onChange={(event) => setLighting(event.target.value as LightingPreset)}
          className="border-border bg-ivory w-full rounded-lg border p-3 text-sm"
        >
          <option value="studio">Studio daylight</option>
          <option value="warm">Warm afternoon</option>
          <option value="soft">Soft ambient</option>
        </select>
      </section>
    </aside>
  )
}
