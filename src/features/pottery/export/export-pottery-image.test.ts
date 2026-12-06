import { afterEach, describe, expect, it, vi } from 'vitest'

import { canvasToPng, createStudioImage } from './export-pottery-image'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('createStudioImage', () => {
  it('rejects a canvas with invalid dimensions', () => {
    const canvas = document.createElement('canvas')

    canvas.width = 0

    expect(() => createStudioImage(canvas)).toThrow('The studio canvas is not ready.')
  })

  it('rejects an unavailable 2D context', () => {
    const canvas = document.createElement('canvas')

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null)

    expect(() => createStudioImage(canvas)).toThrow('Unable to create the export canvas.')
  })

  it('preserves the source canvas dimensions', () => {
    const source = document.createElement('canvas')

    source.width = 1200
    source.height = 800

    const gradient = {
      addColorStop: vi.fn(),
    }

    const context = {
      save: vi.fn(),
      restore: vi.fn(),
      scale: vi.fn(),
      createRadialGradient: vi.fn(() => gradient),
      fillStyle: '',
      fillRect: vi.fn(),
      drawImage: vi.fn(),
    }

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      context as unknown as CanvasRenderingContext2D,
    )

    const result = createStudioImage(source)

    expect(result.width).toBe(1200)
    expect(result.height).toBe(800)
    expect(gradient.addColorStop).toHaveBeenCalledTimes(3)
    expect(context.drawImage).toHaveBeenCalledWith(source, 0, 0)
  })
})

describe('canvasToPng', () => {
  it('converts a canvas into a PNG blob', async () => {
    const canvas = document.createElement('canvas')

    const blob = new Blob(['image'], {
      type: 'image/png',
    })

    const toBlob = vi.spyOn(canvas, 'toBlob').mockImplementation((callback) => {
      callback(blob)
    })

    await expect(canvasToPng(canvas)).resolves.toBe(blob)

    expect(toBlob).toHaveBeenCalledWith(expect.any(Function), 'image/png')
  })

  it('handles failed PNG generation', async () => {
    const canvas = document.createElement('canvas')

    vi.spyOn(canvas, 'toBlob').mockImplementation((callback) => {
      callback(null)
    })

    await expect(canvasToPng(canvas)).rejects.toThrow('Unable to generate the PNG image.')
  })
})
