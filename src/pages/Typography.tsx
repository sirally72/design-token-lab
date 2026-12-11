import { useState, useCallback } from 'react'
import type { TypographyToken } from '@/types'
import { Input } from '@/components/Input'

const DEFAULT_TYPE: TypographyToken[] = [
  {
    name: 'heading-1',
    fontSize: '2.25rem',
    lineHeight: '2.5rem',
    fontWeight: 700,
    fontFamily: 'Georgia, serif',
    letterSpacing: '-0.02em',
  },
  {
    name: 'heading-2',
    fontSize: '1.875rem',
    lineHeight: '2.25rem',
    fontWeight: 600,
    fontFamily: 'Georgia, serif',
    letterSpacing: '-0.01em',
  },
  {
    name: 'heading-3',
    fontSize: '1.5rem',
    lineHeight: '2rem',
    fontWeight: 600,
    fontFamily: 'Georgia, serif',
    letterSpacing: '0',
  },
  {
    name: 'body',
    fontSize: '1rem',
    lineHeight: '1.5rem',
    fontWeight: 400,
    fontFamily: 'system-ui, sans-serif',
    letterSpacing: '0',
  },
  {
    name: 'caption',
    fontSize: '0.875rem',
    lineHeight: '1.25rem',
    fontWeight: 400,
    fontFamily: 'system-ui, sans-serif',
    letterSpacing: '0.01em',
  },
]

export default function TypographyPage() {
  const [tokens, setTokens] = useState<TypographyToken[]>([...DEFAULT_TYPE])
  const [sampleText, setSampleText] = useState('The quick brown fox jumps over the lazy dog')

  const handleUpdate = useCallback(
    (index: number, field: keyof TypographyToken, value: string) => {
      setTokens((prev) =>
        prev.map((t, i) => {
          if (i !== index) return t
          if (field === 'fontWeight') {
            return { ...t, fontWeight: parseInt(value) || t.fontWeight }
          }
          return { ...t, [field]: value }
        }),
      )
    },
    [],
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-token-text">Typography Scale</h1>
        <p className="text-token-text-secondary mt-1">
          Define font sizes, line heights, weights, and families for your design system.
        </p>
      </div>

      <div className="token-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b token-border">
                <th className="px-4 py-3 text-xs font-semibold text-token-text-secondary">Name</th>
                <th className="px-4 py-3 text-xs font-semibold text-token-text-secondary">Font Size</th>
                <th className="px-4 py-3 text-xs font-semibold text-token-text-secondary">Line Height</th>
                <th className="px-4 py-3 text-xs font-semibold text-token-text-secondary">Weight</th>
                <th className="px-4 py-3 text-xs font-semibold text-token-text-secondary">Family</th>
                <th className="px-4 py-3 text-xs font-semibold text-token-text-secondary">Letter Spacing</th>
                <th className="px-4 py-3 text-xs font-semibold text-token-text-secondary">Preview</th>
              </tr>
            </thead>
            <tbody>
              {tokens.map((t, index) => (
                <tr key={t.name} className="border-b token-border/50">
                  <td className="px-4 py-3 font-mono text-sm">{t.name}</td>
                  <td className="px-4 py-3">
                    <Input
                      label=""
                      value={t.fontSize}
                      onChange={(e) => handleUpdate(index, 'fontSize', e.target.value)}
                      className="text-xs p-1.5"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <Input
                      label=""
                      value={t.lineHeight}
                      onChange={(e) => handleUpdate(index, 'lineHeight', e.target.value)}
                      className="text-xs p-1.5"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <Input
                      label=""
                      value={String(t.fontWeight)}
                      onChange={(e) => handleUpdate(index, 'fontWeight', e.target.value)}
                      className="text-xs p-1.5 w-16"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <Input
                      label=""
                      value={t.fontFamily}
                      onChange={(e) => handleUpdate(index, 'fontFamily', e.target.value)}
                      className="text-xs p-1.5"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <Input
                      label=""
                      value={t.letterSpacing}
                      onChange={(e) => handleUpdate(index, 'letterSpacing', e.target.value)}
                      className="text-xs p-1.5 w-20"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-8 flex items-center" style={{ fontFamily: t.fontFamily, fontWeight: t.fontWeight, fontSize: t.fontSize, lineHeight: t.lineHeight, letterSpacing: t.letterSpacing }}>
                      {t.name}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="token-card">
        <h3 className="text-sm font-semibold text-token-text mb-4">Live Preview</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-token-text mb-2">Sample text</label>
            <Input
              label=""
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              placeholder="Type to preview..."
            />
          </div>
          <div className="space-y-3">
            {tokens.map((t) => (
              <div
                key={t.name}
                className="p-4 bg-token-bg rounded border token-border"
                style={{
                  fontFamily: t.fontFamily,
                  fontWeight: t.fontWeight,
                  fontSize: t.fontSize,
                  lineHeight: t.lineHeight,
                  letterSpacing: t.letterSpacing,
                }}
              >
                <div className="text-xs font-medium text-token-text-secondary mb-1">{t.name}</div>
                <div>{sampleText}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
