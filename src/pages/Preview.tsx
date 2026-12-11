import { useState, useCallback } from 'react'
import { getDefaultTokens, tokensToCSS } from '@/utils/tokens'
import type { DesignTokens } from '@/types'
import { Button } from '@/components/Button'

export default function PreviewPage() {
  const [tokens, setTokens] = useState<DesignTokens>(getDefaultTokens())
  const [showCSS, setShowCSS] = useState(false)

  const handleReset = useCallback(() => {
    setTokens(getDefaultTokens())
    setShowCSS(false)
  }, [])

  const cssOutput = tokensToCSS(tokens)

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-token-text">Token Preview</h1>
        <p className="text-token-text-secondary mt-1">
          See how your design tokens render in context. All values are driven by your token definitions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Preview card */}
        <div className="lg:col-span-2">
          <div className="p-8 bg-token-surface border token-border rounded-xl shadow-sm max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-serif font-bold text-token-text" style={{ letterSpacing: '-0.02em' }}>
                  Dashboard Overview
                </h2>
                <p className="text-token-text-secondary text-sm mt-1">Last 30 days · Sep 15 to Dec 10</p>
              </div>
              <Button variant="secondary" size="sm">View All</Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="p-4 bg-token-bg rounded-lg border token-border">
                <p className="text-xs font-semibold text-token-text-secondary uppercase">Revenue</p>
                <p className="text-2xl font-bold text-token-text">$12,450</p>
                <p className="text-xs text-token-success mt-1">+12% vs last period</p>
              </div>
              <div className="p-4 bg-token-bg rounded-lg border token-border">
                <p className="text-xs font-semibold text-token-text-secondary uppercase">Expenses</p>
                <p className="text-2xl font-bold text-token-text">$4,320</p>
                <p className="text-xs text-token-danger mt-1">+5% vs last period</p>
              </div>
              <div className="p-4 bg-token-bg rounded-lg border token-border">
                <p className="text-xs font-semibold text-token-text-secondary uppercase">Net Profit</p>
                <p className="text-2xl font-bold text-token-success">$8,130</p>
              </div>
              <div className="p-4 bg-token-bg rounded-lg border token-border">
                <p className="text-xs font-semibold text-token-text-secondary uppercase">Transactions</p>
                <p className="text-2xl font-bold text-token-text">142</p>
              </div>
            </div>

            <div className="rounded-lg border token-border bg-token-bg p-6">
              <h3 className="text-sm font-semibold text-token-text mb-4">Monthly Activity</h3>
              <div className="flex items-end gap-2 h-32">
                {[4, 7, 3, 8, 5, 9, 6, 7].map((h, i) => (
                  <div key={i} className="flex-1 bg-token-accent rounded-t-sm" style={{ height: `${(h / 9) * 100}%` }} />
                ))}
              </div>
              <div className="flex justify-between text-xs text-token-text-secondary mt-2 px-2">
                {['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A'].map((m, i) => (
                  <span key={i}>{m}</span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button variant="secondary" size="sm">Primary Action</Button>
              <Button variant="danger" size="sm">Destructive Action</Button>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-token-text mb-3">Theme</h3>
            <div className="flex gap-3">
              <button
                onClick={() => document.documentElement.removeAttribute('data-theme')}
                className="flex-1 p-3 rounded-lg border token-border bg-token-bg hover:bg-token-muted transition-colors"
              >
                <div className="text-xs font-medium">Light</div>
              </button>
              <button
                onClick={() => {
                  document.documentElement.setAttribute('data-theme', 'dark')
                  document.documentElement.classList.add('dark')
                }}
                className="flex-1 p-3 rounded-lg border token-border bg-token-surface hover:bg-token-muted/50 transition-colors"
              >
                <div className="text-xs font-medium">Dark</div>
              </button>
            </div>
          </div>

          <div className="border-t token-border pt-4">
            <Button onClick={handleReset} variant="secondary" className="w-full">
              Reset to Defaults
            </Button>
          </div>
        </div>
      </div>

      {showCSS && (
        <div className="token-card">
          <h3 className="text-sm font-semibold text-token-text mb-3">Generated CSS Variables</h3>
          <pre className="font-mono text-xs overflow-x-auto bg-token-bg p-4 rounded border token-border">{cssOutput}</pre>
          <Button variant="secondary" onClick={() => setShowCSS(false)}>Hide CSS</Button>
        </div>
      )}

      <div className="flex justify-end">
        <Button onClick={() => setShowCSS(true)} variant="secondary" size="sm">
          Show CSS Variables
        </Button>
      </div>
    </div>
  )
}
