import { Download, LoaderCircle, RotateCcw, X } from 'lucide-react'

import { Logo } from './Logo'
import { usePotteryStore } from '@/features/pottery/store/use-pottery-store'
import { usePotteryExport } from '@/features/pottery/export/use-pottery-export'

export function StudioHeader() {
  const resetDesign = usePotteryStore((state) => state.resetDesign)

  const isReady = usePotteryExport((state) => state.capture !== null)

  const isExporting = usePotteryExport((state) => state.isExporting)

  const exportImage = usePotteryExport((state) => state.exportImage)

  const error = usePotteryExport((state) => state.error)

  const clearError = usePotteryExport((state) => state.clearError)

  return (
    <header className="border-border bg-surface relative flex min-h-20 shrink-0 flex-wrap items-center justify-between gap-4 border-b px-5 py-4 lg:px-8">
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
          onClick={() => void exportImage()}
          disabled={!isReady || isExporting}
          aria-busy={isExporting}
          title={isReady ? 'Export your creation as a PNG image' : 'Preparing your studio'}
          className="bg-terracotta-dark hover:bg-terracotta flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-white transition-colors disabled:opacity-60"
        >
          {isExporting ? (
            <LoaderCircle size={16} className="animate-spin" />
          ) : (
            <Download size={16} />
          )}

          {isExporting ? 'Exporting...' : 'Export'}
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="border-border bg-surface absolute top-full right-4 left-4 z-50 mt-2 flex items-center justify-between gap-4 rounded-xl border p-4 text-sm shadow-lg sm:left-auto sm:max-w-sm"
        >
          <div>
            <p className="font-medium">Export unsuccessful</p>
            <p className="text-muted mt-1 text-xs">{error}</p>
          </div>

          <button
            type="button"
            onClick={clearError}
            aria-label="Dismiss export error"
            className="hover:bg-surface-muted rounded-lg p-2"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </header>
  )
}
