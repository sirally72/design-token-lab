import { useState, useCallback } from 'react'
import type { ColorToken } from '@/types'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'

const DEFAULT_COLORS: ColorToken[] = [
  { name: 'primary', value: '#2563eb', category: 'brand' },
  { name: 'primary-hover', value: '#1d4ed8', category: 'brand' },
  { name: 'success', value: '#15803d', category: 'semantic' },
  { name: 'danger', value: '#b91c1c', category: 'semantic' },
  { name: 'warning', value: '#b45309', category: 'semantic' },
  { name: 'background', value: '#ffffff', category: 'neutral' },
  { name: 'surface', value: '#f4f5f7', category: 'neutral' },
  { name: 'text', value: '#111827', category: 'neutral' },
  { name: 'text-secondary', value: '#6b7280', category: 'neutral' },
  { name: 'border', value: '#e5e7eb', category: 'neutral' },
]

export default function PalettePage() {
  const [colors, setColors] = useState<ColorToken[]>([...DEFAULT_COLORS])
  const [newName, setNewName] = useState('')
  const [newValue, setNewValue] = useState('#2563eb')
  const [newCategory, setNewCategory] = useState<'brand' | 'semantic' | 'neutral'>('brand')

  const handleAdd = useCallback(() => {
    if (!newName || !newValue) return
    if (colors.some((c) => c.name === newName)) return
    setColors([...colors, { name: newName, value: newValue, category: newCategory }])
    setNewName('')
    setNewValue('#2563eb')
  }, [colors, newName, newValue, newCategory])

  const handleUpdate = useCallback(
    (index: number, field: keyof ColorToken, value: string) => {
      setColors((prev) => prev.map((c, i) => (i === index ? { ...c, [field]: value } : c)))
    },
    [],
  )

  const handleRemove = useCallback((index: number) => {
    setColors((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const categories = [
    { value: 'brand' as const, label: 'Brand' },
    { value: 'semantic' as const, label: 'Semantic' },
    { value: 'neutral' as const, label: 'Neutral' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-3xl font-bold text-token-text">Color Palette</h1>
        <p className="text-token-text-secondary mt-1">
          Create and organize your design system color tokens. Each token gets a CSS variable.
        </p>
      </div>

      <div className="token-card">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-sm font-semibold text-token-text mb-2">Add Color Token</h3>
            <p className="text-xs text-token-text-secondary">
              Hex values only (e.g. #2563eb)
            </p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <Input
              label="Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. primary"
            />
            <Input
              label="Hex"
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="#2563eb"
            />
            <SelectColor categories={categories} value={newCategory} onChange={setNewCategory} />
            <Button onClick={handleAdd} variant="primary">
              Add
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {colors.map((color, index) => (
            <div key={color.name} className="token-card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-token-text">{color.name}</span>
                <span className="text-xs text-token-text-secondary">{color.category}</span>
              </div>
              <div
                className="swatch"
                style={{ backgroundColor: color.value }}
                title={color.value}
              >
                {color.value}
              </div>
              <div className="mt-3 flex gap-2">
                <Input
                  label=""
                  value={color.value}
                  onChange={(e) => handleUpdate(index, 'value', e.target.value)}
                  className="text-xs p-1.5"
                />
                <Button variant="danger" size="sm" onClick={() => handleRemove(index)}>
                  Remove
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SelectColor({
  categories,
  value,
  onChange,
}: {
  categories: { value: 'brand' | 'semantic' | 'neutral'; label: string }[]
  value: 'brand' | 'semantic' | 'neutral'
  onChange: (v: 'brand' | 'semantic' | 'neutral') => void
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as 'brand' | 'semantic' | 'neutral')}
      className="input-field"
    >
      {categories.map((c) => (
        <option key={c.value} value={c.value}>
          {c.label}
        </option>
      ))}
    </select>
  )
}
