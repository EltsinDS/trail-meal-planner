'use client'

import { useLanguage } from "@/src/app/language";
import { useCallback, useMemo, useState } from 'react'
import {
  ActionIcon,
  Button,
  Card,
  Group,
  Modal,
  NumberInput,
  SegmentedControl,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core'
import { useIsMobile } from '@/src/app/hooks/useBreakpoint'
import { useLocalStorageState } from '@/src/app/hooks/useLocalStorageState'
import type { CustomLayout } from '@/src/app/types/layout'
import { clonePresetToCustom, createEmptyCustom } from '@/src/presets/examplePreset'
import { makeUniqueSlug } from '@/src/app/utils/uniqueSlug'
import { useRouter } from 'next/navigation'
import { CUSTOM_LAYOUTS_STORAGE_KEY } from '@/src/app/constants/storage'
import { InstructionsButton } from '@/src/features/layout/LayoutPageBlocks'
import { TransferButtons } from '@/src/features/layout/TransferButtons'
import { IconPlus, IconTrash } from '@tabler/icons-react'

type StorageState = {
  version: 1
  layouts: CustomLayout[]
}

type CreateSource = 'preset' | 'empty'

export default function CustomLayoutsPage() {
  const { t, language } = useLanguage();
  const router = useRouter()
  const isMobile = useIsMobile()
  const { value: storage, setValue: setStorage, hydrated, replaceIfCurrent } = useLocalStorageState<StorageState>(
    CUSTOM_LAYOUTS_STORAGE_KEY,
    { version: 1, layouts: [] },
  )

  const [modalOpen, setModalOpen] = useState(false)
  const [name, setName] = useState('')
  const [people, setPeople] = useState(1)
  const [days, setDays] = useState(3)
  const [source, setSource] = useState<CreateSource>('preset')

  const slugs = useMemo(() => storage.layouts.map(l => l.slug), [storage.layouts])

  const sortedLayouts = useMemo(
    () => [...storage.layouts].sort((a, b) => b.updatedAt - a.updatedAt),
    [storage.layouts],
  )

  const deleteLayout = useCallback(
    (layoutSlug: string) => {
      setStorage(prev => ({
        ...prev,
        layouts: prev.layouts.filter(l => l.slug !== layoutSlug),
      }))
    },
    [setStorage],
  )

  const createLayout = () => {
    const layoutName = name.trim() || t.newPlan
    const nextSlug = makeUniqueSlug(layoutName, slugs)
    const custom =
      source === 'preset'
        ? clonePresetToCustom({ slug: nextSlug, name: layoutName, people, days }, language)
        : createEmptyCustom({ slug: nextSlug, name: layoutName, people, days })

    const nextStorage: StorageState = {
      version: 1,
      layouts: [custom, ...storage.layouts],
    }

    setStorage(nextStorage)
    setModalOpen(false)
    setName('')
    setSource('preset')
    router.push(`/custom/${custom.slug}`)
  }

  const openCreateModal = (nextSource: CreateSource) => {
    setSource(nextSource)
    setModalOpen(true)
  }

  return (
    <Stack gap='lg'>
      <Stack gap='sm'>
        <div>
          <Title order={3} hiddenFrom='sm'>
            {t.plans}
          </Title>
          <Title order={2} visibleFrom='sm'>
            {t.plans}
          </Title>
          <Text c='dimmed' size='sm' maw={{ base: undefined, sm: 560 }}>
            {t.intro}
          </Text>
        </div>
        <InstructionsButton />
        {hydrated && (
          <TransferButtons layouts={storage.layouts}
            save={layouts => replaceIfCurrent(storage, { version: 1, layouts })} />
        )}
      </Stack>

      {storage.layouts.length === 0 ? (
        <Card withBorder radius='md' padding='lg' shadow='xs'>
          <Stack gap='sm' align='stretch'>
            <Text c='dimmed'>{t.noPlans}</Text>
            <Stack gap='xs' hiddenFrom='sm'>
              <Button
                leftSection={<IconPlus size={16} />}
                onClick={() => openCreateModal('preset')}
              >
                {t.copySample}
              </Button>
              <Button
                variant='default'
                leftSection={<IconPlus size={16} />}
                onClick={() => openCreateModal('empty')}
              >
                {t.createBlank}
              </Button>
            </Stack>
            <Group visibleFrom='sm'>
              <Button
                leftSection={<IconPlus size={16} />}
                onClick={() => openCreateModal('preset')}
              >
                {t.copySample}
              </Button>
              <Button
                variant='default'
                leftSection={<IconPlus size={16} />}
                onClick={() => openCreateModal('empty')}
              >
                {t.createBlank}
              </Button>
            </Group>
          </Stack>
        </Card>
      ) : (
        <Stack gap='sm'>
          {sortedLayouts.map(layout => (
            <Card key={layout.slug} withBorder radius='md' padding='md' shadow='xs'>
              <Stack gap='sm' hiddenFrom='sm'>
                <div>
                  <Text fw={600} style={{ wordBreak: 'break-word' }}>
                    {layout.name}
                  </Text>
                  <Text size='sm' c='dimmed'>
                    {layout.people} {t.peopleShort(layout.people)} · {layout.days} {t.daysShort(layout.days)}
                  </Text>
                </div>
                <Group grow>
                  <Button variant='light' onClick={() => router.push(`/custom/${layout.slug}`)}>
                    {t.open}
                  </Button>
                  <ActionIcon data-touch-target
                    variant='subtle'
                    color='red'
                    size='lg'
                    aria-label={t.deletePlan}
                    onClick={() => deleteLayout(layout.slug)}
                  >
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              </Stack>

              <Group justify='space-between' wrap='nowrap' visibleFrom='sm'>
                <div style={{ minWidth: 0 }}>
                  <Text fw={600} truncate>
                    {layout.name}
                  </Text>
                  <Text size='sm' c='dimmed'>
                    {layout.people} {t.peopleShort(layout.people)} · {layout.days} {t.daysShort(layout.days)}
                  </Text>
                </div>
                <Group gap='xs' wrap='nowrap'>
                  <Button variant='light' onClick={() => router.push(`/custom/${layout.slug}`)}>
                    {t.open}
                  </Button>
                  <ActionIcon data-touch-target
                    variant='subtle'
                    color='red'
                    aria-label={t.deletePlan}
                    onClick={() => deleteLayout(layout.slug)}
                  >
                    <IconTrash size={18} />
                  </ActionIcon>
                </Group>
              </Group>
            </Card>
          ))}

          <Stack gap='xs' hiddenFrom='sm'>
            <Button
              variant='default'
              leftSection={<IconPlus size={16} />}
              onClick={() => openCreateModal('preset')}
            >
              {t.copySample}
            </Button>
            <Button
              variant='default'
              leftSection={<IconPlus size={16} />}
              onClick={() => openCreateModal('empty')}
            >
              {t.createBlank}
            </Button>
          </Stack>

          <Group mt='xs' hiddenFrom='base' visibleFrom='sm'>
            <Button
              variant='default'
              leftSection={<IconPlus size={16} />}
              onClick={() => openCreateModal('preset')}
            >
              {t.copySample}
            </Button>
            <Button
              variant='default'
              leftSection={<IconPlus size={16} />}
              onClick={() => openCreateModal('empty')}
            >
              {t.createBlank}
            </Button>
          </Group>
        </Stack>
      )}

      <Modal
        opened={modalOpen}
        onClose={() => setModalOpen(false)}
        title={t.newPlan}
        centered={!isMobile}
        fullScreen={isMobile}
        size={isMobile ? '100%' : 'md'}
      >
        <Stack>
          <SegmentedControl
            fullWidth
            value={source}
            onChange={value => setSource(value as CreateSource)}
            data={[
              { label: t.fromSample, value: 'preset' },
              { label: t.blank, value: 'empty' },
            ]}
          />

          <Text size='sm' c='dimmed'>
            {source === 'preset'
              ? t.copyHint
              : t.blankHint}
          </Text>

          <TextInput label={t.name} value={name} onChange={e => setName(e.target.value)} />
          <NumberInput
            inputMode="numeric"
            label={t.people}
            min={1}
            step={1}
            value={people}
            onChange={v => setPeople(typeof v === 'number' ? v : people)}
          />
          <NumberInput
            inputMode="numeric"
            label={t.days}
            min={1}
            max={90}
            step={1}
            value={days}
            onChange={v => setDays(typeof v === 'number' ? v : days)}
          />

          <Button onClick={createLayout}>
            {source === 'preset' ? t.createSample : t.createBlank}
          </Button>
        </Stack>
      </Modal>
    </Stack>
  )
}
