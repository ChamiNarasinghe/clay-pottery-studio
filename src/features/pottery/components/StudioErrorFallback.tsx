import { RotateCcw, TriangleAlert } from 'lucide-react'

interface StudioErrorFallbackProps {
  onRetry: () => void
}

export function StudioErrorFallback({ onRetry }: StudioErrorFallbackProps) {
  return (
    <div
      role="alert"
      className="flex h-full w-full flex-col items-center justify-center gap-5 px-6 py-8 text-center"
    >
      <div className="bg-surface/70 text-terracotta flex h-16 w-16 shrink-0 items-center justify-center rounded-full">
        <TriangleAlert size={28} strokeWidth={1.5} aria-hidden="true" />
      </div>

      <div className="max-w-xs space-y-3">
        <p className="text-muted text-[10px] tracking-[0.2em] uppercase">Studio unavailable</p>

        <h3 className="font-display text-2xl font-semibold sm:text-3xl">
          The studio needs a moment.
        </h3>

        <p className="text-muted text-sm leading-relaxed">
          We couldn't initialize the 3D preview. Your creation settings are still safe.
        </p>
      </div>

      <button
        type="button"
        onClick={onRetry}
        className="bg-terracotta-dark hover:bg-terracotta flex items-center gap-2 rounded-full px-5 py-3 text-xs font-medium text-white transition-colors"
      >
        <RotateCcw size={15} aria-hidden="true" />
        Retry studio
      </button>

      <p className="text-muted max-w-xs text-[11px] leading-relaxed">
        Make sure hardware acceleration is enabled in your browser.
      </p>
    </div>
  )
}
