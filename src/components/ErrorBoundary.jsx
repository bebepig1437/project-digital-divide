import React from 'react'
import { AlertTriangle, RotateCcw } from 'lucide-react'

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-canvas p-6 text-heading">
          <div className="w-full max-w-md rounded-xl border border-line bg-surface p-8">
            <AlertTriangle size={24} className="text-brand-slate dark:text-brand-teal" />
            <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              An unexpected error occurred while displaying this page. Reloading the page usually clears
              temporary issues.
            </p>

            {import.meta.env.DEV && this.state.error && (
              <div className="mt-4 max-h-32 overflow-auto rounded-lg border border-line bg-wash p-3 text-left text-sm text-ink">
                {this.state.error.toString()}
              </div>
            )}

            <button onClick={this.handleReload} className="btn-primary mt-6">
              <RotateCcw size={15} />
              Reload page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
