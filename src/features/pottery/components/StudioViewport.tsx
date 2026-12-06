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
    <section className="border-border studio-viewport flex min-h-[480px] min-w-0 flex-col overflow-hidden rounded-2xl border lg:min-h-0">
      <header className="flex shrink-0 items-start justify-between gap-3 px-6 pt-6 pb-2">
        <div>
          <p className="text-muted text-[10px] tracking-[0.2em] uppercase">The studio</p>

          <h2 className="font-display mt-1 text-3xl font-semibold">Your creation</h2>
        </div>

        <span className="bg-surface/80 flex items-center gap-2 rounded-full px-3 py-2 text-[10px] tracking-wider uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#858B74]" />
          Live 3D
        </span>
      </header>

      <div className="relative min-h-[300px] flex-1 overflow-hidden lg:min-h-0">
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
      </div>

      <footer className="border-border bg-surface/40 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t px-5 py-4 backdrop-blur-md">
        <div className="space-y-1">
          <p className="text-xs font-medium capitalize">
            {design.shape} · {design.material} finish
          </p>

          <p className="text-muted flex items-center gap-2 text-[10px]">
            <Mouse size={12} />
            Drag to rotate · Scroll to zoom
          </p>
        </div>

        <button
          type="button"
          aria-pressed={autoRotate}
          onClick={toggleAutoRotate}
          className={cn(
            'flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs transition-colors',
            autoRotate
              ? 'bg-terracotta border-terracotta text-white'
              : 'border-border bg-surface/80 hover:bg-surface',
          )}
        >
          <Rotate3D size={15} />
          Auto rotate
        </button>
      </footer>
    </section>
  )
}
