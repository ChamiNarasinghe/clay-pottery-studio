import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useReducedMotion } from './use-reduced-motion'

const QUERY = '(prefers-reduced-motion: reduce)'

function createMatchMediaMock(initialMatches = false) {
  let matches = initialMatches

  const listeners = new Set<() => void>()

  const addEventListener = vi.fn((event: string, listener: () => void) => {
    if (event === 'change') {
      listeners.add(listener)
    }
  })

  const removeEventListener = vi.fn((event: string, listener: () => void) => {
    if (event === 'change') {
      listeners.delete(listener)
    }
  })

  const mediaQuery = {
    get matches() {
      return matches
    },
    media: QUERY,
    onchange: null,
    addEventListener,
    removeEventListener,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }

  const matchMedia = vi.fn(() => mediaQuery)

  vi.stubGlobal('matchMedia', matchMedia)

  return {
    matchMedia,
    addEventListener,
    removeEventListener,

    setMatches(value: boolean) {
      matches = value

      listeners.forEach((listener) => listener())
    },
  }
}

describe('useReducedMotion', () => {
  beforeEach(() => {
    vi.unstubAllGlobals()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('returns false when reduced motion is not enabled', () => {
    createMatchMediaMock(false)

    const { result } = renderHook(() => useReducedMotion())

    expect(result.current).toBe(false)
  })

  it('returns true when reduced motion is enabled', () => {
    createMatchMediaMock(true)

    const { result } = renderHook(() => useReducedMotion())

    expect(result.current).toBe(true)
  })

  it('uses the correct browser media query', () => {
    const { matchMedia } = createMatchMediaMock()

    renderHook(() => useReducedMotion())

    expect(matchMedia).toHaveBeenCalledWith(QUERY)
  })

  it('subscribes to motion preference changes', () => {
    const { addEventListener } = createMatchMediaMock()

    renderHook(() => useReducedMotion())

    expect(addEventListener).toHaveBeenCalledWith('change', expect.any(Function))
  })

  it('updates when reduced motion is enabled', () => {
    const { setMatches } = createMatchMediaMock(false)

    const { result } = renderHook(() => useReducedMotion())

    act(() => {
      setMatches(true)
    })

    expect(result.current).toBe(true)
  })

  it('updates when reduced motion is disabled', () => {
    const { setMatches } = createMatchMediaMock(true)

    const { result } = renderHook(() => useReducedMotion())

    act(() => {
      setMatches(false)
    })

    expect(result.current).toBe(false)
  })

  it('supports repeated motion preference changes', () => {
    const { setMatches } = createMatchMediaMock(false)

    const { result } = renderHook(() => useReducedMotion())

    act(() => {
      setMatches(true)
    })

    expect(result.current).toBe(true)

    act(() => {
      setMatches(false)
    })

    expect(result.current).toBe(false)

    act(() => {
      setMatches(true)
    })

    expect(result.current).toBe(true)
  })

  it('removes its subscription when unmounted', () => {
    const { addEventListener, removeEventListener } = createMatchMediaMock()

    const { unmount } = renderHook(() => useReducedMotion())

    const listener = addEventListener.mock.calls[0][1]

    unmount()

    expect(removeEventListener).toHaveBeenCalledWith('change', listener)
  })

  it('returns false when matchMedia is unavailable', () => {
    vi.stubGlobal('matchMedia', undefined)

    const { result } = renderHook(() => useReducedMotion())

    expect(result.current).toBe(false)
  })
})
