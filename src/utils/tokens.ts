import type { ContrastResult, DesignTokens } from '@/types'

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const match = hex.match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i)
  if (!match) return null
  return {
    r: parseInt(match[1], 16),
    g: parseInt(match[2], 16),
    b: parseInt(match[3], 16),
  }
}

export function rgbToHex(r: number, g: number, b: number): string {
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}

// Relative luminance per WCAG 2.1
function getRelativeLuminance(r: number, g: number, b: number): number {
  const sRGB = [r, g, b].map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * sRGB[0] + 0.7152 * sRGB[1] + 0.0722 * sRGB[2]
}

export function getContrastRatio(color1: string, color2: string): number | null {
  const c1 = hexToRgb(color1)
  const c2 = hexToRgb(color2)
  if (!c1 || !c2) return null

  const l1 = getRelativeLuminance(c1.r, c1.g, c1.b)
  const l2 = getRelativeLuminance(c2.r, c2.g, c2.b)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

export function checkContrast(
  foreground: string,
  background: string,
): ContrastResult {
  const ratio = getContrastRatio(foreground, background)
  if (ratio === null) {
    return {
      foreground,
      background,
      ratio: 0,
      passesAA: false,
      passesAAA: false,
      passesLargeTextAA: false,
    }
  }

  return {
    foreground,
    background,
    ratio: Math.round(ratio * 100) / 100,
    passesAA: ratio >= 4.5,
    passesAAA: ratio >= 7,
    passesLargeTextAA: ratio >= 3,
  }
}

export function generateColorPalette(
  baseHex: string,
  steps: number = 10,
): string[] {
  const base = hexToRgb(baseHex)
  if (!base) return [baseHex]

  const { r, g, b } = base
  const palette: string[] = []

  for (let i = 0; i < steps; i++) {
    const t = i / (steps - 1)
    // Interpolate towards white (lighter) and black (darker)
    const lighter = Math.round(r + (255 - r) * t * 0.6)
    const darker = Math.round(r * (1 - t * 0.7))
    const lg = Math.round(g + (255 - g) * t * 0.6)
    const dg = Math.round(g * (1 - t * 0.7))
    const lb = Math.round(b + (255 - b) * t * 0.6)
    const db = Math.round(b * (1 - t * 0.7))

    // Alternate between lighter and darker shades
    if (i < steps / 2) {
      palette.push(rgbToHex(darker, dg, db))
    } else {
      palette.push(rgbToHex(lighter, lg, lb))
    }
  }

  return palette
}

export function getDefaultTokens(): DesignTokens {
  return {
    colors: [
      { name: 'primary', value: '#2563eb', category: 'brand' },
      { name: 'primary-hover', value: '#1d4ed8', category: 'brand' },
      { name: 'primary-light', value: '#dbeafe', category: 'brand' },
      { name: 'success', value: '#15803d', category: 'semantic' },
      { name: 'success-light', value: '#dcfce7', category: 'semantic' },
      { name: 'danger', value: '#b91c1c', category: 'semantic' },
      { name: 'danger-light', value: '#fee2e2', category: 'semantic' },
      { name: 'warning', value: '#b45309', category: 'semantic' },
      { name: 'warning-light', value: '#fef3c7', category: 'semantic' },
      { name: 'background', value: '#ffffff', category: 'neutral' },
      { name: 'surface', value: '#f4f5f7', category: 'neutral' },
      { name: 'text', value: '#111827', category: 'neutral' },
      { name: 'text-secondary', value: '#6b7280', category: 'neutral' },
      { name: 'border', value: '#e5e7eb', category: 'neutral' },
      { name: 'muted', value: '#f3f4f6', category: 'neutral' },
    ],
    typography: [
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
    ],
    spacing: [
      { name: 'space-1', value: '0.25rem' },
      { name: 'space-2', value: '0.5rem' },
      { name: 'space-3', value: '0.75rem' },
      { name: 'space-4', value: '1rem' },
      { name: 'space-5', value: '1.25rem' },
      { name: 'space-6', value: '1.5rem' },
      { name: 'space-8', value: '2rem' },
      { name: 'space-10', value: '2.5rem' },
    ],
    shadows: [
      { name: 'shadow-sm', value: '0 1px 2px 0 rgb(0 0 0 / 0.05)' },
      { name: 'shadow', value: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)' },
      { name: 'shadow-md', value: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' },
      { name: 'shadow-lg', value: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)' },
    ],
    borderRadius: [
      { name: 'radius-none', value: '0' },
      { name: 'radius-sm', value: '0.25rem' },
      { name: 'radius', value: '0.375rem' },
      { name: 'radius-md', value: '0.5rem' },
      { name: 'radius-lg', value: '0.75rem' },
      { name: 'radius-xl', value: '1rem' },
      { name: 'radius-full', value: '9999px' },
    ],
  }
}

export function tokensToCSS(tokens: DesignTokens): string {
  const lines: string[] = [':root {']

  tokens.colors.forEach((c: { name: string; value: string }) => {
    lines.push(`  --color-${c.name}: ${c.value};`)
  })

  tokens.typography.forEach((t: { name: string; fontSize: string; lineHeight: string; fontWeight: number }) => {
    lines.push(`  --font-${t.name}: ${t.fontSize} / ${t.lineHeight};`)
    lines.push(`  --font-weight-${t.name}: ${t.fontWeight};`)
  })

  tokens.spacing.forEach((s: { name: string; value: string }) => {
    lines.push(`  --space-${s.name}: ${s.value};`)
  })

  tokens.shadows.forEach((s: { name: string; value: string }) => {
    lines.push(`  --shadow-${s.name}: ${s.value};`)
  })

  tokens.borderRadius.forEach((r: { name: string; value: string }) => {
    lines.push(`  --radius-${r.name}: ${r.value};`)
  })

  lines.push('}')
  return lines.join('\n')
}

export function tokensToJSON(tokens: DesignTokens): string {
  return JSON.stringify(tokens, null, 2)
}
