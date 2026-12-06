import { ceramicColors } from '../presets/colors'
import type { PotteryDesign } from '../types/pottery'

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function createExportFilename(design: PotteryDesign): string {
  const color = ceramicColors.find(
    (item) => item.value.toLowerCase() === design.color.toLowerCase(),
  )

  const colorName = slugify(color?.name ?? design.color) || 'custom'

  return `clay-${design.shape}-${colorName}-${design.material}.png`
}
