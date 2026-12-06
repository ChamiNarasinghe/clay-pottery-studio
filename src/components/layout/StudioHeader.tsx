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
    <header className="border-border bg-surface relative flex min-h-20 shrink-0 flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5 sm:py-4 lg:px-8">
      <Logo />

      <p className="font-display text-muted hidden text-xl italic lg:block">
        Shape something beautiful.
      </p>

      <div className="flex w-full items-center gap-3 sm:w-auto">
        <button
          type="button"
          onClick={resetDesign}
          className="border-border hover:bg-surface-muted flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm transition-colors sm:flex-none"
        >
          <RotateCcw size={16} aria-hidden="true" />
          Reset
        </button>

        <button
          type="button"
          onClick={() => void exportImage()}
          disabled={!isReady || isExporting}
          aria-busy={isExporting}
          title={isReady ? 'Export your creation as a PNG image' : 'Preparing your studio'}
          className="bg-terracotta-dark hover:bg-[#754632]cl flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm text-white transition-colors disabled:opacity-60 sm:flex-none"
        >
          {isExporting ? (
            <LoaderCircle
              size={16}
              aria-hidden="true"
              className="animate-spin motion-reduce:animate-none"
            />
          ) : (
            <Download size={16} aria-hidden="true" />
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
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  )
}
