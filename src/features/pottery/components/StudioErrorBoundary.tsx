import { Component, type ErrorInfo, type ReactNode } from 'react'

import { usePotteryExport } from '../export/use-pottery-export'
import { StudioErrorFallback } from './StudioErrorFallback'

interface StudioErrorBoundaryProps {
  children: ReactNode
}

interface StudioErrorBoundaryState {
  hasError: boolean
  attempt: number
}

export class StudioErrorBoundary extends Component<
  StudioErrorBoundaryProps,
  StudioErrorBoundaryState
> {
  state: StudioErrorBoundaryState = {
    hasError: false,
    attempt: 0,
  }

  static getDerivedStateFromError(): Partial<StudioErrorBoundaryState> {
    return {
      hasError: true,
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    usePotteryExport.getState().setCapture(null)

    if (import.meta.env.DEV) {
      console.error('CLAY studio rendering failed:', error, info)
    }
  }

  private handleRetry = () => {
    const exportStore = usePotteryExport.getState()

    exportStore.setCapture(null)
    exportStore.clearError()

    this.setState((previousState) => ({
      hasError: false,
      attempt: previousState.attempt + 1,
    }))
  }

  render() {
    if (this.state.hasError) {
      return <StudioErrorFallback onRetry={this.handleRetry} />
    }

    return (
      <div key={this.state.attempt} className="h-full w-full">
        {this.props.children}
      </div>
    )
  }
}
