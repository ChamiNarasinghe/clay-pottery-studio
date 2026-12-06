import { shapePresets } from '../presets/shapes'
import { usePotteryStore } from '../store/use-pottery-store'
import { ShapeIcon } from './ShapeIcon'
import { cn } from '@/lib/cn'

export function ShapeLibrary() {
  const selectedShape = usePotteryStore((state) => state.design.shape)
  const setShape = usePotteryStore((state) => state.setShape)

  return (
    <aside className="studio-panel border-border bg-surface rounded-2xl border p-5">
      <p className="text-muted text-[10px] tracking-[0.2em] uppercase">01 — Select</p>

      <h2 className="font-display mt-2 text-3xl font-semibold">Shape library</h2>

      <p className="text-muted mt-2 text-xs leading-relaxed">Every creation begins with a form.</p>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-1">
        {shapePresets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            aria-pressed={selectedShape === preset.id}
            onClick={() => setShape(preset.id)}
            className={cn(
              'flex flex-col items-center gap-3 rounded-xl border p-3 text-left transition-colors lg:flex-row',
              selectedShape === preset.id
                ? 'border-primary bg-sand/30'
                : 'border-border hover:bg-ivory',
            )}
          >
            <div className="bg-ivory flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
              <ShapeIcon shape={preset.id} className="text-terracotta h-8 w-8" />
            </div>

            <div>
              <p className="text-sm font-medium">{preset.name}</p>

              <p className="text-muted mt-1 text-[10px]">{preset.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="border-border mt-6 border-t pt-5">
        <p className="font-display text-muted text-lg italic">Made by you, inspired by nature.</p>
      </div>
    </aside>
  )
}
