import type { PotteryShape } from '../types/pottery'

const paths: Record<PotteryShape, string> = {
  vase: 'M23 6H41C39 17 42 22 49 32C62 51 47 59 32 59C17 59 2 51 15 32C22 22 25 17 23 6Z',
  bowl: 'M5 22H59C56 46 47 54 32 54C17 54 8 46 5 22Z',
  cup: 'M15 10H49L44 55H20L15 10Z',
  bottle: 'M25 4H39V20C39 26 49 29 49 40V56H15V40C15 29 25 26 25 20V4Z',
  planter: 'M8 12H56L48 55H16L8 12Z',
}

interface ShapeIconProps {
  shape: PotteryShape
  className?: string
}

export function ShapeIcon({ shape, className }: ShapeIconProps) {
  return (
    <svg viewBox="0 0 64 64" fill="currentColor" className={className} aria-hidden="true">
      <path d={paths[shape]} />
    </svg>
  )
}
