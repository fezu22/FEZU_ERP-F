import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  render() {
    if (this.state.error) return (
      <main className="min-h-[55vh] grid place-items-center px-4">
        <div className="text-center space-y-4">
          <h2 className="text-xl font-bold text-[#1c1917]">Something went wrong</h2>
          <p className="text-sm text-[#78716c]">{this.state.error?.message || 'An unexpected error occurred.'}</p>
          <button className="px-5 py-2.5 rounded-xl bg-[#1c1917] text-white text-sm font-semibold cursor-pointer" onClick={() => this.setState({ error: null })}>Try again</button>
        </div>
      </main>
    )
    return this.props.children
  }
}
