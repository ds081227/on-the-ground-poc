<script setup lang="ts">
import type { AdminStats, Booking } from '#shared/types'
import { formatDate } from '#shared/utils/date'

const { t, locale } = useI18n()

definePageMeta({ layout: 'admin', middleware: 'admin' })

const { data: stats } = await useFetch<AdminStats>('/api/admin/stats')
const { data: bookings } = await useFetch<Booking[]>('/api/admin/bookings')

const recentBookings = computed(() =>
  (bookings.value ?? [])
    .filter(b => b.status !== 'cancelled')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5),
)

const statCards = computed(() => [
  { label: t('admin.upcomingEvents'), value: stats.value?.upcomingEventsCount ?? 0, icon: 'i-lucide-calendar-days' },
  { label: t('admin.bookingsThisMonth'), value: stats.value?.bookingsThisMonth ?? 0, icon: 'i-lucide-bookmark' },
  { label: t('admin.totalEvents'), value: stats.value?.totalEvents ?? 0, icon: 'i-lucide-book-open' },
  { label: t('admin.nextBooking'), value: stats.value?.nextBookingDate ? formatDate(stats.value.nextBookingDate, locale.value) : '—', icon: 'i-lucide-clock' },
])
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-white mb-6">{{ t('admin.dashboard') }}</h1>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div
        v-for="card in statCards"
        :key="card.label"
        class="p-5 rounded-lg bg-stone-900 border border-stone-800/50"
      >
        <div class="flex items-center gap-3 mb-2">
          <UIcon :name="card.icon" class="size-5 text-stone-500" />
          <p class="text-xs text-stone-500 uppercase tracking-wider">{{ card.label }}</p>
        </div>
        <p class="text-2xl font-bold text-white">{{ card.value }}</p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="p-5 rounded-lg bg-stone-900 border border-stone-800/50">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-sm font-semibold text-stone-300">{{ t('admin.quickActions') }}</h2>
        </div>
        <div class="flex flex-wrap gap-3">
          <NuxtLink to="/admin/bookings">
            <UButton variant="outline" size="sm">
              <UIcon name="i-lucide-plus" class="size-4" />
              {{ t('admin.addBooking') }}
            </UButton>
          </NuxtLink>
          <NuxtLink to="/admin/events">
            <UButton variant="outline" size="sm">
              <UIcon name="i-lucide-plus" class="size-4" />
              {{ t('admin.addEvent') }}
            </UButton>
          </NuxtLink>
        </div>
      </div>

      <div class="p-5 rounded-lg bg-stone-900 border border-stone-800/50">
        <h2 class="text-sm font-semibold text-stone-300 mb-4">{{ t('admin.recentBookings') }}</h2>
        <div v-if="recentBookings.length" class="space-y-3">
          <div
            v-for="booking in recentBookings"
            :key="booking.id"
            class="flex items-center justify-between text-sm"
          >
            <div>
              <p class="text-stone-200">{{ booking.clientName }}</p>
              <p class="text-xs text-stone-500">{{ booking.date }} · {{ booking.session }}</p>
            </div>
            <UBadge
              :color="booking.status === 'confirmed' ? 'success' : 'warning'"
              variant="subtle"
              size="xs"
            >
              {{ booking.status }}
            </UBadge>
          </div>
        </div>
        <p v-else class="text-sm text-stone-600">{{ t('admin.noBookings') }}</p>
      </div>
    </div>
  </div>
</template>
