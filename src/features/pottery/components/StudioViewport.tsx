import { ShapeIcon } from './ShapeIcon'
import { usePotteryStore } from '../store/use-pottery-store'

export function StudioViewport() {
  const design = usePotteryStore((state) => state.design)

  return (
    <section className="border-border relative flex min-h-[420px] min-w-0 flex-col overflow-hidden rounded-2xl border bg-[#e5dbcd] lg:min-h-0">
      <div className="absolute top-6 right-6 left-6 flex items-center justify-between gap-3">
        <div>
          <p className="text-muted text-[10px] tracking-[0.2em] uppercase">The studio</p>

          <h2 className="font-display mt-1 text-3xl font-semibold">Your creation</h2>
        </div>

        <span className="bg-surface/80 rounded-full px-3 py-2 text-[10px] tracking-wider uppercase">
          Preview
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center px-6 pt-24 pb-16">
        <div style={{ color: design.color }}>
          <ShapeIcon shape={design.shape} className="h-48 w-48 sm:h-64 sm:w-64" />
        </div>

        <div className="h-5 w-48 rounded-[50%] bg-black/10 blur-md" />

        <p className="text-muted mt-10 text-xs">3D rendering coming in the next phase.</p>
      </div>

      <div className="absolute right-4 bottom-5 left-4 text-center">
        <p className="text-muted text-xs capitalize">
          {design.shape} · {design.material} finish
        </p>
      </div>
    </section>
  )
}
