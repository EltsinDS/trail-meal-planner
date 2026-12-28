'use client'

import { PresetLayoutDetail } from '@/src/features/layout/PresetLayoutDetail'
import { useLanguage } from '@/src/app/language'
import { sampleFor } from '@/src/presets/examplePreset'

export default function PresetPage() {
  const { language } = useLanguage()
  return <PresetLayoutDetail preset={sampleFor(language)} />
}
