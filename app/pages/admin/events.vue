<script setup lang="ts">
import type { EventItem, EventMedia, EventParticipant } from '#shared/types'

const { t } = useI18n()

definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data: events, refresh } = await useFetch<EventItem[]>('/api/admin/events')

const showForm = ref(false)
const editingId = ref<number | null>(null)
const saving = ref(false)

interface EventForm {
  titleEn: string
  titleZh: string
  slug: string
  descriptionEn: string
  descriptionZh: string
  date: string
  timeStart: string
  timeEnd: string
  coverImage: string
  status: 'upcoming' | 'past' | 'draft'
  media: Omit<EventMedia, 'id'>[]
  participants: Omit<EventParticipant, 'id'>[]
}

const emptyForm: EventForm = {
  titleEn: '',
  titleZh: '',
  slug: '',
  descriptionEn: '',
  descriptionZh: '',
  date: '',
  timeStart: '10:00',
  timeEnd: '18:00',
  coverImage: '',
  status: 'draft',
  media: [],
  participants: [],
}

const form = reactive<EventForm>({ ...emptyForm })

function openAddForm() {
  Object.assign(form, structuredClone(emptyForm))
  form.media = []
  form.participants = []
  editingId.value = null
  showForm.value = true
}

function openEditForm(event: EventItem) {
  Object.assign(form, {
    titleEn: event.titleEn,
    titleZh: event.titleZh,
    slug: event.slug,
    descriptionEn: event.descriptionEn,
    descriptionZh: event.descriptionZh,
    date: event.date,
    timeStart: event.timeStart,
    timeEnd: event.timeEnd,
    coverImage: event.coverImage,
    status: event.status,
  })
  form.media = event.media.map(m => ({ ...m }))
  form.participants = event.participants.map(p => ({ ...p }))
  editingId.value = event.id
  showForm.value = true
}

function cancelForm() {
  showForm.value = false
  editingId.value = null
}

function addMedia() {
  form.media.push({
    type: 'image',
    url: '',
    captionEn: null,
    captionZh: null,
    sortOrder: form.media.length,
  })
}

function removeMedia(index: number) {
  form.media.splice(index, 1)
}

function addParticipant() {
  form.participants.push({
    name: '',
    role: null,
    sortOrder: form.participants.length,
  })
}

function removeParticipant(index: number) {
  form.participants.splice(index, 1)
}

function generateSlug() {
  form.slug = form.titleEn
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function saveEvent() {
  saving.value = true
  try {
    if (!form.slug) generateSlug()

    if (editingId.value) {
      await $fetch(`/api/admin/events/${editingId.value}`, {
        method: 'PUT',
        body: { ...form },
      })
    }
    else {
      await $fetch('/api/admin/events', {
        method: 'POST',
        body: { ...form },
      })
    }
    showForm.value = false
    editingId.value = null
    await refresh()
  }
  catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to save'
    alert(message)
  }
  finally {
    saving.value = false
  }
}

async function deleteEvent(id: number) {
  if (!confirm(t('admin.deleteConfirm'))) return
  try {
    await $fetch(`/api/admin/events/${id}`, { method: 'DELETE' })
    await refresh()
  }
  catch {
    alert('Failed to delete')
  }
}

function getStatusColor(status: string) {
  if (status === 'upcoming') return 'success' as const
  if (status === 'draft') return 'warning' as const
  return 'neutral' as const
}

const statusOptions = [
  { label: t('admin.upcoming'), value: 'upcoming' },
  { label: t('admin.pastStatus'), value: 'past' },
  { label: t('admin.draft'), value: 'draft' },
]

const mediaTypeOptions = ['image', 'youtube', 'instagram']
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-white">{{ t('admin.events') }}</h1>
      <UButton v-if="!showForm" @click="openAddForm">
        <UIcon name="i-lucide-plus" class="size-4" />
        {{ t('admin.addEvent') }}
      </UButton>
    </div>

    <!-- Form Panel -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="showForm" class="mb-6 p-6 rounded-lg bg-stone-900 border border-stone-800/50">
        <h2 class="text-lg font-semibold text-white mb-4">
          {{ editingId ? t('admin.editEvent') : t('admin.addEvent') }}
        </h2>
        <form class="space-y-6" @submit.prevent="saveEvent">
          <!-- Basic Info -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm text-stone-400 mb-1">{{ t('admin.titleEn') }}</label>
              <UInput v-model="form.titleEn" required @blur="!editingId && !form.slug && generateSlug()" />
            </div>
            <div>
              <label class="block text-sm text-stone-400 mb-1">{{ t('admin.titleZh') }}</label>
              <UInput v-model="form.titleZh" required />
            </div>
            <div>
              <label class="block text-sm text-stone-400 mb-1">{{ t('admin.slug') }}</label>
              <UInput v-model="form.slug" />
            </div>
            <div>
              <label class="block text-sm text-stone-400 mb-1">{{ t('admin.eventStatus') }}</label>
              <USelect v-model="form.status" :items="statusOptions" value-key="value" />
            </div>
            <div>
              <label class="block text-sm text-stone-400 mb-1">{{ t('admin.date') }}</label>
              <UInput v-model="form.date" type="date" required />
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-sm text-stone-400 mb-1">{{ t('admin.timeStart') }}</label>
                <UInput v-model="form.timeStart" type="time" />
              </div>
              <div>
                <label class="block text-sm text-stone-400 mb-1">{{ t('admin.timeEnd') }}</label>
                <UInput v-model="form.timeEnd" type="time" />
              </div>
            </div>
            <div class="sm:col-span-2">
              <label class="block text-sm text-stone-400 mb-1">{{ t('admin.coverImage') }}</label>
              <UInput v-model="form.coverImage" placeholder="https://..." />
            </div>
            <div class="sm:col-span-2">
              <label class="block text-sm text-stone-400 mb-1">{{ t('admin.descriptionEn') }}</label>
              <UTextarea v-model="form.descriptionEn" :rows="3" />
            </div>
            <div class="sm:col-span-2">
              <label class="block text-sm text-stone-400 mb-1">{{ t('admin.descriptionZh') }}</label>
              <UTextarea v-model="form.descriptionZh" :rows="3" />
            </div>
          </div>

          <!-- Participants -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <label class="text-sm font-medium text-stone-300">{{ t('admin.participantsSection') }}</label>
              <button type="button" class="text-xs text-stone-500 hover:text-white" @click="addParticipant">
                + {{ t('admin.addParticipant') }}
              </button>
            </div>
            <div v-for="(p, i) in form.participants" :key="i" class="flex items-center gap-2 mb-2">
              <UInput v-model="p.name" :placeholder="t('admin.participantName')" class="flex-1" />
              <UInput v-model="p.role" :placeholder="t('admin.participantRole')" class="flex-1" />
              <button type="button" class="p-1 text-stone-600 hover:text-red-400" @click="removeParticipant(i)">
                <UIcon name="i-lucide-x" class="size-4" />
              </button>
            </div>
          </div>

          <!-- Media -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <label class="text-sm font-medium text-stone-300">{{ t('admin.mediaSection') }}</label>
              <button type="button" class="text-xs text-stone-500 hover:text-white" @click="addMedia">
                + {{ t('admin.addMedia') }}
              </button>
            </div>
            <div v-for="(m, i) in form.media" :key="i" class="flex items-center gap-2 mb-2">
              <USelect v-model="m.type" :items="mediaTypeOptions" class="w-28 shrink-0" />
              <UInput v-model="m.url" :placeholder="t('admin.mediaUrl')" class="flex-1" />
              <button type="button" class="p-1 text-stone-600 hover:text-red-400" @click="removeMedia(i)">
                <UIcon name="i-lucide-x" class="size-4" />
              </button>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-3 pt-2">
            <UButton type="submit" :loading="saving">
              {{ t('common.save') }}
            </UButton>
            <UButton variant="ghost" @click="cancelForm">
              {{ t('common.cancel') }}
            </UButton>
          </div>
        </form>
      </div>
    </Transition>

    <!-- Table -->
    <div class="rounded-lg bg-stone-900 border border-stone-800/50 overflow-x-auto">
      <table v-if="events?.length" class="w-full text-sm">
        <thead>
          <tr class="border-b border-stone-800">
            <th class="text-left px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium">{{ t('admin.title') }}</th>
            <th class="text-left px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium hidden sm:table-cell">{{ t('admin.date') }}</th>
            <th class="text-left px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium">{{ t('admin.status') }}</th>
            <th class="text-right px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium">{{ t('admin.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="event in events"
            :key="event.id"
            class="border-b border-stone-800/50 hover:bg-stone-800/30 transition-colors"
          >
            <td class="px-4 py-3">
              <p class="text-stone-200">{{ event.titleEn }}</p>
              <p class="text-xs text-stone-500">{{ event.titleZh }}</p>
            </td>
            <td class="px-4 py-3 text-stone-400 hidden sm:table-cell">{{ event.date }}</td>
            <td class="px-4 py-3">
              <UBadge :color="getStatusColor(event.status)" variant="subtle" size="xs">
                {{ event.status }}
              </UBadge>
            </td>
            <td class="px-4 py-3 text-right">
              <div class="flex items-center justify-end gap-1">
                <NuxtLink
                  :to="`/events/${event.slug}`"
                  target="_blank"
                  class="p-1.5 rounded text-stone-500 hover:text-white hover:bg-stone-700 transition-colors"
                >
                  <UIcon name="i-lucide-external-link" class="size-4" />
                </NuxtLink>
                <button
                  class="p-1.5 rounded text-stone-500 hover:text-white hover:bg-stone-700 transition-colors"
                  @click="openEditForm(event)"
                >
                  <UIcon name="i-lucide-pencil" class="size-4" />
                </button>
                <button
                  class="p-1.5 rounded text-stone-500 hover:text-red-400 hover:bg-stone-700 transition-colors"
                  @click="deleteEvent(event.id)"
                >
                  <UIcon name="i-lucide-trash-2" class="size-4" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else class="text-center text-stone-600 py-12">{{ t('admin.noEvents') }}</p>
    </div>
  </div>
</template>
