import { lazy, Suspense, useEffect } from 'react'
import { Hand, Mouse, Rotate3D } from 'lucide-react'

import { cn } from '@/lib/cn'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { usePotteryStore } from '../store/use-pottery-store'
import { usePotteryExport } from '../export/use-pottery-export'
import { StudioErrorBoundary } from './StudioErrorBoundary'

const PotteryScene = lazy(() => import('../scene/PotteryScene'))

export function StudioViewport() {
  const design = usePotteryStore((state) => state.design)

  const autoRotate = usePotteryStore((state) => state.autoRotate)

  const toggleAutoRotate = usePotteryStore((state) => state.toggleAutoRotate)

  const isReady = usePotteryExport((state) => state.capture !== null)

  const prefersReducedMotion = useReducedMotion()

  const isAutoRotateActive = autoRotate && !prefersReducedMotion

  const isAutoRotateDisabled = !isReady || prefersReducedMotion

  useEffect(() => {
    if (prefersReducedMotion && usePotteryStore.getState().autoRotate) {
      usePotteryStore.getState().toggleAutoRotate()
    }
  }, [prefersReducedMotion])

  return (
    <section
      aria-labelledby="studio-viewport-title"
      className="border-border studio-viewport flex min-h-[420px] min-w-0 flex-col overflow-hidden rounded-2xl border sm:min-h-[480px] lg:min-h-0"
    >
      <header className="flex shrink-0 items-start justify-between gap-2 px-4 pt-4 pb-2 sm:px-6 sm:pt-6">
        <div>
          <p className="text-muted text-[10px] tracking-[0.2em] uppercase">The studio</p>

          <h2
            id="studio-viewport-title"
            className="font-display mt-1 text-2xl font-semibold sm:text-3xl"
          >
            Your creation
          </h2>
        </div>

        <span
          role="status"
          className="bg-surface/80 flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-[10px] tracking-wider uppercase"
        >
          <span
            aria-hidden="true"
            className={cn('h-1.5 w-1.5 rounded-full', isReady ? 'bg-[#858B74]' : 'bg-terracotta')}
          />

          {isReady ? 'Live 3D' : 'Studio not ready'}
        </span>
      </header>

      <div className="relative min-h-[280px] flex-1 overflow-hidden sm:min-h-[320px] lg:min-h-0">
        <div className="absolute inset-0">
          <StudioErrorBoundary>
            <Suspense
              fallback={
                <div
                  role="status"
                  className="flex h-full flex-col items-center justify-center gap-4"
                >
                  <div
                    aria-hidden="true"
                    className="border-sand border-t-terracotta h-8 w-8 animate-spin rounded-full border-2 motion-reduce:animate-none"
                  />

                  <p className="text-muted text-xs">Preparing your studio...</p>
                </div>
              }
            >
              <PotteryScene />
            </Suspense>
          </StudioErrorBoundary>
        </div>
      </div>

      <footer className="border-border bg-surface/40 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t px-4 py-3 backdrop-blur-md sm:px-5 sm:py-4">
        <div className="space-y-1">
          <p className="text-xs font-medium capitalize">
            {design.shape} · {design.material} finish
          </p>

          <p className="studio-mouse-hint text-muted flex items-center gap-2 text-[10px]">
            <Mouse size={12} aria-hidden="true" />
            Drag to rotate · Scroll to zoom
          </p>

          <p className="studio-touch-hint text-muted items-center gap-2 text-[10px]">
            <Hand size={12} aria-hidden="true" />
            Swipe to rotate · Pinch to zoom
          </p>

          <p className="studio-mouse-hint text-muted text-[10px]">
            Focus preview for keyboard controls
          </p>

          {prefersReducedMotion && <p className="text-muted text-[10px]">Reduced motion enabled</p>}
        </div>

        <button
          type="button"
          aria-pressed={isAutoRotateActive}
          onClick={toggleAutoRotate}
          disabled={isAutoRotateDisabled}
          title={
            prefersReducedMotion
              ? 'Auto rotation is disabled by your motion preference'
              : !isReady
                ? 'Preparing your studio'
                : 'Automatically rotate your creation'
          }
          className={cn(
            'flex min-h-11 items-center gap-2 rounded-full border px-4 py-2.5 text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-50',
            isAutoRotateActive
              ? 'bg-terracotta-dark border-terracotta-dark text-white'
              : 'border-border bg-surface/80 hover:bg-surface',
          )}
        >
          <Rotate3D size={15} aria-hidden="true" />
          Auto rotate
        </button>
      </footer>
    </section>
  )
}
