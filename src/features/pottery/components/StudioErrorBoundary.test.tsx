import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { usePotteryExport } from '../export/use-pottery-export'
import { StudioErrorBoundary } from './StudioErrorBoundary'
import { StudioErrorFallback } from './StudioErrorFallback'

function BrokenScene(): never {
  throw new Error('Simulated WebGL failure')
}

describe('StudioErrorBoundary', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => {})

    usePotteryExport.setState({
      capture: null,
      isExporting: false,
      error: null,
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()

    usePotteryExport.setState({
      capture: null,
      isExporting: false,
      error: null,
    })
  })

  it('renders its children when no error occurs', () => {
    render(
      <StudioErrorBoundary>
        <p>Pottery scene</p>
      </StudioErrorBoundary>,
    )

    expect(screen.getByText('Pottery scene')).toBeInTheDocument()
  })

  it('displays the fallback when the scene fails', () => {
    render(
      <StudioErrorBoundary>
        <BrokenScene />
      </StudioErrorBoundary>,
    )

    expect(screen.getByRole('alert')).toBeInTheDocument()

    expect(screen.getByText('The studio needs a moment.')).toBeInTheDocument()
  })

  it('provides a retry button', () => {
    render(
      <StudioErrorBoundary>
        <BrokenScene />
      </StudioErrorBoundary>,
    )

    expect(screen.getByRole('button', { name: 'Retry studio' })).toBeEnabled()
  })

  it('clears the export capture handler after a rendering failure', () => {
    usePotteryExport.getState().setCapture(() => {
      return document.createElement('canvas')
    })

    render(
      <StudioErrorBoundary>
        <BrokenScene />
      </StudioErrorBoundary>,
    )

    expect(usePotteryExport.getState().capture).toBeNull()
  })

  it('recovers successfully when retrying a recovered scene', () => {
    let shouldThrow = true

    function RecoverableScene() {
      if (shouldThrow) {
        throw new Error('Temporary rendering failure')
      }

      return <p>Studio recovered</p>
    }

    render(
      <StudioErrorBoundary>
        <RecoverableScene />
      </StudioErrorBoundary>,
    )

    shouldThrow = false

    fireEvent.click(screen.getByRole('button', { name: 'Retry studio' }))

    expect(screen.getByText('Studio recovered')).toBeInTheDocument()

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('clears an existing export error when retrying', () => {
    render(
      <StudioErrorBoundary>
        <BrokenScene />
      </StudioErrorBoundary>,
    )

    usePotteryExport.setState({
      error: 'Previous export failure',
    })

    fireEvent.click(screen.getByRole('button', { name: 'Retry studio' }))

    expect(usePotteryExport.getState().error).toBeNull()
  })

  it('continues displaying the fallback if retry fails', () => {
    render(
      <StudioErrorBoundary>
        <BrokenScene />
      </StudioErrorBoundary>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Retry studio' }))

    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('keeps surrounding application content available', () => {
    render(
      <>
        <p>Customization panel</p>

        <StudioErrorBoundary>
          <BrokenScene />
        </StudioErrorBoundary>
      </>,
    )

    expect(screen.getByText('Customization panel')).toBeInTheDocument()

    expect(screen.getByRole('alert')).toBeInTheDocument()
  })
})

describe('StudioErrorFallback', () => {
  it('calls the retry handler when requested', () => {
    const onRetry = vi.fn()

    render(<StudioErrorFallback onRetry={onRetry} />)

    fireEvent.click(screen.getByRole('button', { name: 'Retry studio' }))

    expect(onRetry).toHaveBeenCalledTimes(1)
  })

  it('provides browser recovery guidance', () => {
    render(<StudioErrorFallback onRetry={vi.fn()} />)

    expect(screen.getByText(/hardware acceleration/i)).toBeInTheDocument()
  })
})
