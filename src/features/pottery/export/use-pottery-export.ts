import { create } from 'zustand'

import { usePotteryStore } from '../store/use-pottery-store'
import { createExportFilename } from './create-export-filename'
import { canvasToPng, downloadPng } from './export-pottery-image'

type CaptureHandler = () => HTMLCanvasElement

interface PotteryExportStore {
  capture: CaptureHandler | null
  isExporting: boolean
  error: string | null

  setCapture: (capture: CaptureHandler | null) => void
  clearError: () => void
  exportImage: () => Promise<void>
}

export const usePotteryExport = create<PotteryExportStore>()((set, get) => ({
  capture: null,
  isExporting: false,
  error: null,

  setCapture: (capture) => set({ capture }),

  clearError: () => set({ error: null }),

  exportImage: async () => {
    const { capture, isExporting } = get()

    if (!capture || isExporting) return

    set({
      isExporting: true,
      error: null,
    })

    try {
      const design = usePotteryStore.getState().design

      const filename = createExportFilename(design)
      const canvas = capture()
      const blob = await canvasToPng(canvas)

      downloadPng(blob, filename)
    } catch (error) {
      set({
        error:
          error instanceof Error
            ? error.message
            : 'Unable to export your creation. Please try again.',
      })
    } finally {
      set({ isExporting: false })
    }
  },
}))
