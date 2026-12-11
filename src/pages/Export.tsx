import { useState } from 'react'
import { getDefaultTokens, tokensToCSS, tokensToJSON } from '@/utils/tokens'
import type { DesignTokens } from '@/types'
import { Button } from '@/components/Button'

export default function ExportPage() {
  const [tokens, setTokens] = useState<DesignTokens>(getDefaultTokens())
  const [format, setFormat] = useState<'css' | 'json'>('css')
  const [copied, setCopied] = useState(false)

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target?.result as string)
        setTokens(parsed as DesignTokens)
      } catch {
        alert('Invalid JSON file')
      }
    }
    reader.readAsText(file)
  }

  const output = format === 'css' ? tokensToCSS(tokens) : tokensToJSON(tokens)
  const mime = format === 'css' ? 'text/css' : 'application/json'
  const ext = format === 'css' ? 'css' : 'json'

  const handleDownload = () => {
    const blob = new Blob([output], { type: mime })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `design-tokens.${ext}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-token-text">Export Tokens</h1>
        <p className="text-token-text-secondary mt-1">
          Export your design tokens as CSS variables or JSON for use in your projects.
        </p>
      </div>

      <div className="token-card">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-token-text">Import Tokens</h3>
            <p className="text-xs text-token-text-secondary">
              Upload a JSON file to replace current tokens.
            </p>
            <input type="file" accept=".json" onChange={handleImport} className="input-field" />
          </div>

          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-token-text">Export Format</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setFormat('css')}
                className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  format === 'css'
                    ? 'bg-token-accent text-white border-token-accent'
                    : 'bg-token-bg text-token-text border-token-border hover:bg-token-muted'
                }`}
              >
                CSS Variables
              </button>
              <button
                onClick={() => setFormat('json')}
                className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  format === 'json'
                    ? 'bg-token-accent text-white border-token-accent'
                    : 'bg-token-bg text-token-text border-token-border hover:bg-token-muted'
                }`}
              >
                JSON
              </button>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <Button onClick={handleCopy} variant="secondary" className="w-full">
              {copied ? 'Copied!' : 'Copy to Clipboard'}
            </Button>
            <Button onClick={handleDownload} variant="primary" className="w-full">
              Download .{ext}
            </Button>
          </div>
        </div>
      </div>

      <div className="token-card">
        <h3 className="text-sm font-semibold text-token-text mb-4">Output</h3>
        <pre className={`font-mono text-xs p-4 rounded border token-border overflow-x-auto ${
          format === 'css' ? 'bg-token-bg' : 'bg-token-surface'
        }`}>{output}</pre>
      </div>
    </div>
  )
}
