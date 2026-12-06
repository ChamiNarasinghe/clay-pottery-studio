import { StudioHeader } from '@/components/layout/StudioHeader'
import { StudioFooter } from '@/components/layout/StudioFooter'

import { ShapeLibrary } from '@/features/pottery/components/ShapeLibrary'
import { StudioViewport } from '@/features/pottery/components/StudioViewport'
import { CustomizationPanel } from '@/features/pottery/components/CustomizationPanel'

export default function App() {
  return (
    <div className="bg-background flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
      <a
        href="#studio"
        className="bg-surface sr-only z-50 rounded-lg p-3 focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        Skip to studio
      </a>

      <StudioHeader />

      <main
        id="studio"
        tabIndex={-1}
        className="mx-auto grid w-full max-w-[1800px] min-w-0 flex-1 grid-cols-[minmax(0,1fr)] gap-3 p-3 sm:gap-4 sm:p-4 lg:min-h-0 lg:grid-cols-[220px_minmax(0,1fr)_280px] lg:grid-rows-[minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)_300px] xl:p-6"
      >
        <ShapeLibrary />

        <StudioViewport />

        <CustomizationPanel />
      </main>

      <StudioFooter />
    </div>
  )
}
