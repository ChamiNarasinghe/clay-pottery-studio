import { beforeEach, describe, expect, it, vi } from 'vitest'

import { usePotteryStore } from '../store/use-pottery-store'
import { createExportFilename } from './create-export-filename'
import { canvasToPng, downloadPng } from './export-pottery-image'
import { usePotteryExport } from './use-pottery-export'

vi.mock('./export-pottery-image', () => ({
  canvasToPng: vi.fn(),
  downloadPng: vi.fn(),
}))

describe('usePotteryExport', () => {
  beforeEach(() => {
    vi.resetAllMocks()

    usePotteryStore.getState().resetDesign()

    usePotteryExport.setState({
      capture: null,
      isExporting: false,
      error: null,
    })
  })

  it('initializes with the default export state', () => {
    const state = usePotteryExport.getState()

    expect(state.capture).toBeNull()
    expect(state.isExporting).toBe(false)
    expect(state.error).toBeNull()
  })

  it('registers a capture handler', () => {
    const capture = vi.fn(() => document.createElement('canvas'))

    usePotteryExport.getState().setCapture(capture)

    expect(usePotteryExport.getState().capture).toBe(capture)
  })

  it('removes a capture handler', () => {
    const capture = vi.fn(() => document.createElement('canvas'))

    usePotteryExport.getState().setCapture(capture)
    usePotteryExport.getState().setCapture(null)

    expect(usePotteryExport.getState().capture).toBeNull()
  })

  it('does not export without a capture handler', async () => {
    await usePotteryExport.getState().exportImage()

    expect(canvasToPng).not.toHaveBeenCalled()
    expect(downloadPng).not.toHaveBeenCalled()
    expect(usePotteryExport.getState().isExporting).toBe(false)
  })

  it('exports the current pottery design successfully', async () => {
    const canvas = document.createElement('canvas')
    const capture = vi.fn(() => canvas)

    const blob = new Blob(['pottery'], {
      type: 'image/png',
    })

    const filename = createExportFilename(usePotteryStore.getState().design)

    vi.mocked(canvasToPng).mockResolvedValue(blob)

    usePotteryExport.getState().setCapture(capture)

    await usePotteryExport.getState().exportImage()

    expect(capture).toHaveBeenCalledOnce()
    expect(canvasToPng).toHaveBeenCalledWith(canvas)
    expect(downloadPng).toHaveBeenCalledWith(blob, filename)

    expect(usePotteryExport.getState().isExporting).toBe(false)
    expect(usePotteryExport.getState().error).toBeNull()
  })

  it('prevents simultaneous exports', async () => {
    const canvas = document.createElement('canvas')
    const capture = vi.fn(() => canvas)

    const blob = new Blob(['pottery'], {
      type: 'image/png',
    })

    let resolveExport!: (value: Blob) => void

    vi.mocked(canvasToPng).mockImplementation(
      () =>
        new Promise<Blob>((resolve) => {
          resolveExport = resolve
        }),
    )

    usePotteryExport.getState().setCapture(capture)

    const firstExport = usePotteryExport.getState().exportImage()

    expect(usePotteryExport.getState().isExporting).toBe(true)

    await usePotteryExport.getState().exportImage()

    expect(capture).toHaveBeenCalledOnce()

    resolveExport(blob)

    await firstExport

    expect(downloadPng).toHaveBeenCalledOnce()
    expect(usePotteryExport.getState().isExporting).toBe(false)
  })

  it('handles capture failures', async () => {
    const capture = vi.fn(() => {
      throw new Error('The 3D studio is unavailable.')
    })

    usePotteryExport.getState().setCapture(capture)

    await usePotteryExport.getState().exportImage()

    expect(usePotteryExport.getState().error).toBe('The 3D studio is unavailable.')

    expect(usePotteryExport.getState().isExporting).toBe(false)
    expect(downloadPng).not.toHaveBeenCalled()
  })

  it('handles PNG generation failures', async () => {
    const capture = vi.fn(() => document.createElement('canvas'))

    vi.mocked(canvasToPng).mockRejectedValue(new Error('Unable to generate the PNG image.'))

    usePotteryExport.getState().setCapture(capture)

    await usePotteryExport.getState().exportImage()

    expect(usePotteryExport.getState().error).toBe('Unable to generate the PNG image.')

    expect(usePotteryExport.getState().isExporting).toBe(false)
    expect(downloadPng).not.toHaveBeenCalled()
  })

  it('handles unexpected non-Error failures', async () => {
    const capture = vi.fn(() => document.createElement('canvas'))

    vi.mocked(canvasToPng).mockRejectedValue('Unexpected failure')

    usePotteryExport.getState().setCapture(capture)

    await usePotteryExport.getState().exportImage()

    expect(usePotteryExport.getState().error).toBe(
      'Unable to export your creation. Please try again.',
    )

    expect(usePotteryExport.getState().isExporting).toBe(false)
  })

  it('clears an existing export error', () => {
    usePotteryExport.setState({
      error: 'Export failed.',
    })

    usePotteryExport.getState().clearError()

    expect(usePotteryExport.getState().error).toBeNull()
  })

  it('recovers from a failed export on retry', async () => {
    const capture = vi.fn(() => document.createElement('canvas'))

    const blob = new Blob(['pottery'], {
      type: 'image/png',
    })

    vi.mocked(canvasToPng)
      .mockRejectedValueOnce(new Error('Export failed.'))
      .mockResolvedValueOnce(blob)

    usePotteryExport.getState().setCapture(capture)

    await usePotteryExport.getState().exportImage()

    expect(usePotteryExport.getState().error).toBe('Export failed.')

    await usePotteryExport.getState().exportImage()

    expect(usePotteryExport.getState().error).toBeNull()
    expect(usePotteryExport.getState().isExporting).toBe(false)
    expect(downloadPng).toHaveBeenCalledOnce()
  })
})
