<script setup lang="ts">
import type { Booking } from '#shared/types'

const { t } = useI18n()

definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data: bookings, refresh } = await useFetch<Booking[]>('/api/admin/bookings')

const showForm = ref(false)
const editingId = ref<number | null>(null)
const saving = ref(false)

const emptyForm = {
  date: '',
  session: 'AM' as 'AM' | 'PM',
  clientName: '',
  eventType: '',
  contactEmail: '',
  contactPhone: '',
  notes: '',
  status: 'confirmed' as 'confirmed' | 'tentative' | 'cancelled',
}

const form = reactive({ ...emptyForm })

function openAddForm() {
  Object.assign(form, emptyForm)
  editingId.value = null
  showForm.value = true
}

function openEditForm(booking: Booking) {
  Object.assign(form, {
    date: booking.date,
    session: booking.session,
    clientName: booking.clientName,
    eventType: booking.eventType,
    contactEmail: booking.contactEmail,
    contactPhone: booking.contactPhone,
    notes: booking.notes ?? '',
    status: booking.status,
  })
  editingId.value = booking.id
  showForm.value = true
}

function cancelForm() {
  showForm.value = false
  editingId.value = null
}

async function saveBooking() {
  saving.value = true
  try {
    if (editingId.value) {
      await $fetch(`/api/admin/bookings/${editingId.value}`, {
        method: 'PUT',
        body: form,
      })
    }
    else {
      await $fetch('/api/admin/bookings', {
        method: 'POST',
        body: form,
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

async function deleteBooking(id: number) {
  if (!confirm(t('admin.deleteConfirm'))) return
  try {
    await $fetch(`/api/admin/bookings/${id}`, { method: 'DELETE' })
    await refresh()
  }
  catch {
    alert('Failed to delete')
  }
}

function getStatusColor(status: string) {
  if (status === 'confirmed') return 'success' as const
  if (status === 'tentative') return 'warning' as const
  return 'error' as const
}

const sessionOptions = ['AM', 'PM']
const statusOptions = [
  { label: t('admin.confirmed'), value: 'confirmed' },
  { label: t('admin.tentative'), value: 'tentative' },
  { label: t('admin.cancelled'), value: 'cancelled' },
]
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-white">{{ t('admin.bookings') }}</h1>
      <UButton v-if="!showForm" @click="openAddForm">
        <UIcon name="i-lucide-plus" class="size-4" />
        {{ t('admin.addBooking') }}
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
          {{ editingId ? t('admin.editBooking') : t('admin.addBooking') }}
        </h2>
        <form class="grid grid-cols-1 sm:grid-cols-2 gap-4" @submit.prevent="saveBooking">
          <div>
            <label class="block text-sm text-stone-400 mb-1">{{ t('admin.date') }}</label>
            <UInput v-model="form.date" type="date" required />
          </div>
          <div>
            <label class="block text-sm text-stone-400 mb-1">{{ t('admin.session') }}</label>
            <USelect v-model="form.session" :items="sessionOptions" />
          </div>
          <div>
            <label class="block text-sm text-stone-400 mb-1">{{ t('admin.clientName') }}</label>
            <UInput v-model="form.clientName" required />
          </div>
          <div>
            <label class="block text-sm text-stone-400 mb-1">{{ t('admin.eventType') }}</label>
            <UInput v-model="form.eventType" required />
          </div>
          <div>
            <label class="block text-sm text-stone-400 mb-1">{{ t('admin.contactEmail') }}</label>
            <UInput v-model="form.contactEmail" type="email" />
          </div>
          <div>
            <label class="block text-sm text-stone-400 mb-1">{{ t('admin.contactPhone') }}</label>
            <UInput v-model="form.contactPhone" type="tel" />
          </div>
          <div>
            <label class="block text-sm text-stone-400 mb-1">{{ t('admin.status') }}</label>
            <USelect v-model="form.status" :items="statusOptions" value-key="value" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-sm text-stone-400 mb-1">{{ t('admin.notes') }}</label>
            <UTextarea v-model="form.notes" :rows="2" />
          </div>
          <div class="sm:col-span-2 flex items-center gap-3 pt-2">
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
      <table v-if="bookings?.length" class="w-full text-sm">
        <thead>
          <tr class="border-b border-stone-800">
            <th class="text-left px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium">{{ t('admin.date') }}</th>
            <th class="text-left px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium">{{ t('admin.session') }}</th>
            <th class="text-left px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium">{{ t('admin.clientName') }}</th>
            <th class="text-left px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium hidden sm:table-cell">{{ t('admin.eventType') }}</th>
            <th class="text-left px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium">{{ t('admin.status') }}</th>
            <th class="text-right px-4 py-3 text-xs text-stone-500 uppercase tracking-wider font-medium">{{ t('admin.actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="booking in bookings"
            :key="booking.id"
            class="border-b border-stone-800/50 hover:bg-stone-800/30 transition-colors"
          >
            <td class="px-4 py-3 text-stone-200">{{ booking.date }}</td>
            <td class="px-4 py-3 text-stone-300">{{ booking.session }}</td>
            <td class="px-4 py-3 text-stone-200">{{ booking.clientName }}</td>
            <td class="px-4 py-3 text-stone-400 hidden sm:table-cell">{{ booking.eventType }}</td>
            <td class="px-4 py-3">
              <UBadge :color="getStatusColor(booking.status)" variant="subtle" size="xs">
                {{ booking.status }}
              </UBadge>
            </td>
            <td class="px-4 py-3 text-right">
              <div class="flex items-center justify-end gap-1">
                <button
                  class="p-1.5 rounded text-stone-500 hover:text-white hover:bg-stone-700 transition-colors"
                  @click="openEditForm(booking)"
                >
                  <UIcon name="i-lucide-pencil" class="size-4" />
                </button>
                <button
                  class="p-1.5 rounded text-stone-500 hover:text-red-400 hover:bg-stone-700 transition-colors"
                  @click="deleteBooking(booking.id)"
                >
                  <UIcon name="i-lucide-trash-2" class="size-4" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <p v-else class="text-center text-stone-600 py-12">{{ t('admin.noBookings') }}</p>
    </div>
  </div>
</template>
