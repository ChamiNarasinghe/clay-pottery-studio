import { describe, expect, it } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('combines class names', () => {
    expect(cn('flex', 'items-center')).toBe('flex items-center')
  })

  it.each([
    { hidden: true, expected: 'hidden' },
    { hidden: false, expected: 'flex' },
  ])('handles conditional classes when hidden is $hidden', ({ hidden, expected }) => {
    expect(cn('flex', hidden && 'hidden')).toBe(expected)
  })

  it('merges conflicting Tailwind classes', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4')
  })
})
