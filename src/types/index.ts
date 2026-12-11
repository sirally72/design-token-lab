export type TokenType = 'color' | 'typography' | 'spacing' | 'shadow' | 'border-radius'

export interface ColorToken {
  name: string
  value: string // hex
  category: string
}

export interface TypographyToken {
  name: string
  fontSize: string // rem
  lineHeight: string
  fontWeight: number
  fontFamily: string
  letterSpacing: string
}

export interface SpacingToken {
  name: string
  value: string // rem
}

export interface ShadowToken {
  name: string
  value: string // CSS box-shadow
}

export interface BorderRadiusToken {
  name: string
  value: string // rem
}

export interface DesignTokens {
  colors: ColorToken[]
  typography: TypographyToken[]
  spacing: SpacingToken[]
  shadows: ShadowToken[]
  borderRadius: BorderRadiusToken[]
}

export interface ContrastResult {
  foreground: string
  background: string
  ratio: number
  passesAA: boolean
  passesAAA: boolean
  passesLargeTextAA: boolean
}
