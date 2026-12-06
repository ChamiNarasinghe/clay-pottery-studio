export function createStudioImage(source: HTMLCanvasElement): HTMLCanvasElement {
  if (source.width === 0 || source.height === 0) {
    throw new Error('The studio canvas is not ready.')
  }

  const canvas = document.createElement('canvas')

  canvas.width = source.width
  canvas.height = source.height

  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('Unable to create the export canvas.')
  }

  const { width, height } = canvas

  context.save()

  context.scale(width, height)

  const gradient = context.createRadialGradient(0.5, 0.38, 0, 0.5, 0.38, Math.hypot(0.5, 0.62))

  gradient.addColorStop(0, '#F2EADF')
  gradient.addColorStop(0.45, '#E8DECE')
  gradient.addColorStop(1, '#DCD0BE')

  context.fillStyle = gradient
  context.fillRect(0, 0, 1, 1)

  context.restore()

  context.drawImage(source, 0, 0)

  return canvas
}

export function canvasToPng(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('Unable to generate the PNG image.'))
        return
      }

      resolve(blob)
    }, 'image/png')
  })
}

export function downloadPng(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = filename

  try {
    document.body.appendChild(link)
    link.click()
  } finally {
    link.remove()

    window.setTimeout(() => {
      URL.revokeObjectURL(url)
    }, 1000)
  }
}
