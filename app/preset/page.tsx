'use client'

import { PresetLayoutDetail } from '@/src/features/layout/PresetLayoutDetail'
import { examplePreset } from '@/src/presets/examplePreset'

export default function PresetPage() {
  return <PresetLayoutDetail preset={examplePreset} />
}
