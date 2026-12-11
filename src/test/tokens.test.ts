import { describe, it, expect } from 'vitest'
import {
  hexToRgb,
  rgbToHex,
  getContrastRatio,
  checkContrast,
  generateColorPalette,
  tokensToCSS,
  tokensToJSON,
} from '@/utils/tokens'
import type { DesignTokens } from '@/types'

describe('hexToRgb', () => {
  it('converts a valid hex string to RGB', () => {
    const result = hexToRgb('#2563eb')
    expect(result).toEqual({ r: 37, g: 99, b: 235 })
  })

  it('converts hex without hash', () => {
    const result = hexToRgb('2563eb')
    expect(result).toEqual({ r: 37, g: 99, b: 235 })
  })

  it('returns null for invalid hex', () => {
    expect(hexToRgb('not-a-color')).toBeNull()
    expect(hexToRgb('#GGG')).toBeNull()
  })
})

describe('rgbToHex', () => {
  it('converts RGB to hex', () => {
    expect(rgbToHex(37, 99, 235)).toBe('#2563eb')
  })

  it('pads single-digit values', () => {
    expect(rgbToHex(0, 0, 0)).toBe('#000000')
    expect(rgbToHex(255, 255, 255)).toBe('#ffffff')
  })
})

describe('getContrastRatio', () => {
  it('returns 21:1 for black on white', () => {
    const ratio = getContrastRatio('#000000', '#ffffff')
    expect(ratio).toBeCloseTo(21, 0)
  })

  it('returns 1:1 for same color', () => {
    const ratio = getContrastRatio('#2563eb', '#2563eb')
    expect(ratio).toBeCloseTo(1, 0)
  })

  it('returns null for invalid colors', () => {
    expect(getContrastRatio('invalid', '#ffffff')).toBeNull()
    expect(getContrastRatio('#ffffff', 'invalid')).toBeNull()
  })
})

describe('checkContrast', () => {
  it('passes WCAG AAA for black on white', () => {
    const result = checkContrast('#000000', '#ffffff')
    expect(result.ratio).toBeCloseTo(21, 0)
    expect(result.passesAA).toBe(true)
    expect(result.passesAAA).toBe(true)
    expect(result.passesLargeTextAA).toBe(true)
  })

  it('fails for low contrast', () => {
    const result = checkContrast('#cccccc', '#ffffff')
    expect(result.passesAA).toBe(false)
    expect(result.passesAAA).toBe(false)
    expect(result.passesLargeTextAA).toBe(false)
  })
})

describe('generateColorPalette', () => {
  it('generates the requested number of steps', () => {
    const palette = generateColorPalette('#2563eb', 10)
    expect(palette).toHaveLength(10)
  })

  it('returns valid hex colors', () => {
    const palette = generateColorPalette('#2563eb', 5)
    palette.forEach((color) => {
      expect(color).toMatch(/^#[0-9a-f]{6}$/i)
    })
  })
})

describe('tokensToCSS', () => {
  it('generates CSS variables from tokens', () => {
    const tokens: DesignTokens = {
      colors: [{ name: 'primary', value: '#2563eb', category: 'brand' }],
      typography: [],
      spacing: [],
      shadows: [],
      borderRadius: [],
    }
    const css = tokensToCSS(tokens)
    expect(css).toContain('--color-primary: #2563eb;')
    expect(css).toContain(':root {')
  })
})

describe('tokensToJSON', () => {
  it('serializes tokens to JSON', () => {
    const tokens: DesignTokens = {
      colors: [{ name: 'primary', value: '#2563eb', category: 'brand' }],
      typography: [],
      spacing: [],
      shadows: [],
      borderRadius: [],
    }
    const json = tokensToJSON(tokens)
    const parsed = JSON.parse(json)
    expect(parsed.colors[0].name).toBe('primary')
    expect(parsed.colors[0].value).toBe('#2563eb')
  })
})
