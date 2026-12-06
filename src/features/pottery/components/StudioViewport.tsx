import { lazy, Suspense } from 'react'
import { Mouse, Rotate3D } from 'lucide-react'

import { cn } from '@/lib/cn'
import { usePotteryStore } from '../store/use-pottery-store'

const PotteryScene = lazy(() => import('../scene/PotteryScene'))

export function StudioViewport() {
  const design = usePotteryStore((state) => state.design)
  const autoRotate = usePotteryStore((state) => state.autoRotate)
  const toggleAutoRotate = usePotteryStore((state) => state.toggleAutoRotate)

  return (
    <section className="border-border relative flex min-h-[420px] min-w-0 flex-col overflow-hidden rounded-2xl border bg-[#e5dbcd] lg:min-h-0">
      <div className="absolute inset-0">
        <Suspense
          fallback={
            <div className="flex h-full flex-col items-center justify-center gap-4">
              <div className="border-sand border-t-terracotta h-8 w-8 animate-spin rounded-full border-2" />

              <p className="text-muted text-xs">Preparing your studio...</p>
            </div>
          }
        >
          <PotteryScene />
        </Suspense>
      </div>

      <div className="pointer-events-none absolute top-6 right-6 left-6 flex items-start justify-between gap-3">
        <div>
          <p className="text-muted text-[10px] tracking-[0.2em] uppercase">The studio</p>

          <h2 className="font-display mt-1 text-3xl font-semibold">Your creation</h2>
        </div>

        <span className="bg-surface/80 rounded-full px-3 py-2 text-[10px] tracking-wider uppercase">
          Live 3D
        </span>
      </div>

      <div className="absolute right-5 bottom-16 left-5 flex justify-center">
        <button
          type="button"
          aria-pressed={autoRotate}
          onClick={toggleAutoRotate}
          className={cn(
            'flex items-center gap-2 rounded-full border px-4 py-2 text-xs backdrop-blur-md transition-colors',
            autoRotate
              ? 'bg-terracotta border-terracotta text-white'
              : 'border-border bg-surface/80 hover:bg-surface',
          )}
        >
          <Rotate3D size={16} />
          Auto rotate
        </button>
      </div>

      <div className="pointer-events-none absolute right-4 bottom-4 left-4 space-y-2 text-center">
        <p className="text-muted text-xs capitalize">
          {design.shape} · {design.material} finish
        </p>

        <p className="text-muted flex items-center justify-center gap-2 text-[10px]">
          <Mouse size={12} />
          Drag to rotate · Scroll to zoom
        </p>
      </div>
    </section>
  )
}
