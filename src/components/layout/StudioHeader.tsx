import { Download, RotateCcw } from 'lucide-react'

import { Logo } from './Logo'
import { usePotteryStore } from '@/features/pottery/store/use-pottery-store'

export function StudioHeader() {
  const resetDesign = usePotteryStore((state) => state.resetDesign)

  return (
    <header className="border-border bg-surface flex min-h-20 shrink-0 flex-wrap items-center justify-between gap-4 border-b px-5 py-4 lg:px-8">
      <Logo />

      <p className="font-display text-muted hidden text-xl italic lg:block">
        Shape something beautiful.
      </p>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={resetDesign}
          className="border-border hover:bg-surface-muted flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm transition-colors"
        >
          <RotateCcw size={16} />
          Reset
        </button>

        <button
          type="button"
          disabled
          title="Available when the 3D engine is ready"
          className="bg-terracotta-dark flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-white disabled:opacity-60"
        >
          <Download size={16} />
          Export
        </button>
      </div>
    </header>
  )
}
