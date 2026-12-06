import { shapePresets } from '../presets/shapes'
import { usePotteryStore } from '../store/use-pottery-store'
import { ShapeIcon } from './ShapeIcon'
import { cn } from '@/lib/cn'

export function ShapeLibrary() {
  const selectedShape = usePotteryStore((state) => state.design.shape)

  const setShape = usePotteryStore((state) => state.setShape)

  return (
    <aside
      aria-labelledby="shape-library-title"
      className="studio-panel border-border bg-surface min-w-0 rounded-2xl border p-4 lg:p-5"
    >
      <p className="text-muted text-[10px] tracking-[0.2em] uppercase">01 — Select</p>

      <h2 id="shape-library-title" className="font-display mt-2 text-2xl font-semibold lg:text-3xl">
        Shape library
      </h2>

      <p className="text-muted mt-2 hidden text-xs leading-relaxed lg:block">
        Every creation begins with a form.
      </p>

      <div className="mt-4 flex gap-2 overflow-x-auto p-1 sm:grid sm:grid-cols-5 lg:mt-6 lg:grid-cols-1 lg:gap-3 lg:overflow-visible lg:p-0">
        {shapePresets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            aria-pressed={selectedShape === preset.id}
            aria-label={preset.name}
            onClick={() => setShape(preset.id)}
            className={cn(
              'flex min-w-[76px] shrink-0 flex-col items-center justify-center gap-2 rounded-xl border p-2 text-center transition-colors sm:min-w-0 lg:flex-row lg:justify-start lg:gap-3 lg:p-3 lg:text-left',
              selectedShape === preset.id
                ? 'border-primary bg-sand/30'
                : 'border-border hover:bg-ivory',
            )}
          >
            <div className="bg-ivory flex h-10 w-10 shrink-0 items-center justify-center rounded-lg lg:h-12 lg:w-12">
              <ShapeIcon shape={preset.id} className="text-terracotta h-7 w-7 lg:h-8 lg:w-8" />
            </div>

            <div>
              <p className="text-xs font-medium lg:text-sm">{preset.name}</p>

              <p className="text-muted mt-1 hidden text-[10px] lg:block">{preset.description}</p>
            </div>
          </button>
        ))}
      </div>

      <div className="border-border mt-6 hidden border-t pt-5 lg:block">
        <p className="font-display text-muted text-lg italic">Made by you, inspired by nature.</p>
      </div>
    </aside>
  )
}
