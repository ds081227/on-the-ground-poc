<script setup lang="ts">
import type { DayAvailability } from '#shared/types'

const { t } = useI18n()

defineProps<{
  day: number
  availability?: DayAvailability
  isPast: boolean
  isToday: boolean
}>()

function getSlotClass(status: 'available' | 'booked' | undefined, isPast: boolean): string {
  if (isPast) return 'bg-stone-800/30 text-stone-600'
  if (status === 'booked') return 'bg-stone-600 text-stone-200'
  return 'bg-stone-700/40 text-stone-300'
}
</script>

<template>
  <div
    class="calendar-cell p-1.5 sm:p-2 rounded-md min-h-[60px] sm:min-h-[80px]"
    :class="{
      'bg-stone-800/20': isPast,
      'bg-stone-800/40': !isPast,
      'ring-1 ring-stone-500': isToday,
    }"
  >
    <p
      class="text-xs sm:text-sm font-medium mb-1"
      :class="isPast ? 'text-stone-600' : 'text-stone-200'"
    >
      {{ day }}
      <span v-if="isToday" class="text-[10px] text-stone-400 ml-0.5">{{ t('calendar.today') }}</span>
    </p>
    <div class="space-y-0.5">
      <div
        class="text-[10px] sm:text-xs px-1 py-0.5 rounded text-center"
        :class="getSlotClass(availability?.am, isPast)"
      >
        {{ t('calendar.am') }}
      </div>
      <div
        class="text-[10px] sm:text-xs px-1 py-0.5 rounded text-center"
        :class="getSlotClass(availability?.pm, isPast)"
      >
        {{ t('calendar.pm') }}
      </div>
    </div>
  </div>
</template>
