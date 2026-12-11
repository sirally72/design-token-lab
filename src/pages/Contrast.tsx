import { useState, useMemo } from 'react'
import { checkContrast } from '@/utils/tokens'
import type { ContrastResult } from '@/types'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'

const PRESETS: Array<{ name: string; foreground: string; background: string }> = [
  { name: 'Primary on white', foreground: '#2563eb', background: '#ffffff' },
  { name: 'White on primary', foreground: '#ffffff', background: '#2563eb' },
  { name: 'Text on surface', foreground: '#111827', background: '#f4f5f7' },
  { name: 'Danger on white', foreground: '#b91c1c', background: '#ffffff' },
  { name: 'Secondary on neutral', foreground: '#6b7280', background: '#f3f4f6' },
  { name: 'Dark mode text', foreground: '#e5e7eb', background: '#0b0c10' },
  { name: 'Dark mode accent', foreground: '#3b82f6', background: '#13151b' },
]

export default function ContrastPage() {
  const [foreground, setForeground] = useState('#2563eb')
  const [background, setBackground] = useState('#ffffff')
  const [result, setResult] = useState<ContrastResult | null>(null)

  const handleCheck = useMemo(
    () => () => {
      const r = checkContrast(foreground, background)
      setResult(r)
    },
    [foreground, background],
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-token-text">Contrast Checker</h1>
        <p className="text-token-text-secondary mt-1">
          Verify WCAG 2.1 contrast ratios for your color combinations.
        </p>
      </div>

      <div className="token-card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <Input
              label="Foreground Color"
              value={foreground}
              onChange={(e) => setForeground(e.target.value)}
              placeholder="#2563eb"
            />
            <div className="h-24 rounded-lg border token-border flex items-center justify-center" style={{ backgroundColor: foreground }}>
              <span className="text-sm font-medium">{foreground}</span>
            </div>
          </div>
          <div className="space-y-4">
            <Input
              label="Background Color"
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              placeholder="#ffffff"
            />
            <div className="h-24 rounded-lg border token-border flex items-center justify-center" style={{ backgroundColor: background }}>
              <span className="text-sm font-medium">{background}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <Button onClick={handleCheck} variant="primary">
            Check Contrast
          </Button>
        </div>

        {result && (
          <div className="mt-6 p-6 bg-token-surface border token-border rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-token-text">Result</h3>
              <span className={`text-sm font-bold ${result.passesAA ? 'text-token-success' : 'text-token-danger'}`}>
                {result.ratio}:1
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="p-3 bg-token-bg rounded border token-border">
                <p className="text-xs font-semibold text-token-text-secondary uppercase">WCAG AA</p>
                <p className={`text-sm font-bold ${result.passesAA ? 'text-token-success' : 'text-token-text'}`}>
                  {result.passesAA ? 'Pass' : 'Fail'}
                </p>
              </div>
              <div className="p-3 bg-token-bg rounded border token-border">
                <p className="text-xs font-semibold text-token-text-secondary uppercase">WCAG AAA</p>
                <p className={`text-sm font-bold ${result.passesAAA ? 'text-token-success' : 'text-token-text'}`}>
                  {result.passesAAA ? 'Pass' : 'Fail'}
                </p>
              </div>
              <div className="p-3 bg-token-bg rounded border token-border">
                <p className="text-xs font-semibold text-token-text-secondary uppercase">Large Text AA</p>
                <p className={`text-sm font-bold ${result.passesLargeTextAA ? 'text-token-success' : 'text-token-text'}`}>
                  {result.passesLargeTextAA ? 'Pass' : 'Fail'}
                </p>
              </div>
            </div>

            <div className="mt-4 p-3 bg-token-muted rounded text-sm">
              <p className="font-medium text-token-text mb-1">What this means:</p>
              <p className="text-token-text-secondary">
                {result.passesAAA
                  ? 'Excellent contrast — passes WCAG AAA for all text sizes.'
                  : result.passesAA
                    ? 'Good contrast — passes WCAG AA for normal and large text.'
                    : result.passesLargeTextAA
                      ? 'Limited contrast — passes WCAG AA for large text only (18px+ or 14px+ bold).'
                      : 'Insufficient contrast — does not meet WCAG AA requirements.'}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8">
          <h4 className="text-sm font-semibold text-token-text mb-3">Quick presets</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {PRESETS.map((p) => (
              <button
                key={p.name}
                onClick={() => {
                  setForeground(p.foreground)
                  setBackground(p.background)
                  setResult(null)
                }}
                className="flex flex-col items-center gap-2 p-3 bg-token-surface border token-border rounded-lg text-sm text-token-text hover:bg-token-muted transition-colors"
              >
                <div className="w-12 h-8 rounded border token-border flex items-center justify-center text-[10px]" style={{ backgroundColor: p.background }}>
                  {p.foreground.slice(0, 4)}
                </div>
                <span className="text-xs text-token-text-secondary">{p.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
