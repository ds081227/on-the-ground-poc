<script setup lang="ts">
import { getMonthName, getDaysInMonth, getFirstDayOfWeek, toISODateString } from '#shared/utils/date'

const { t, locale } = useI18n()
const { currentDate, year, month, availability, status, prevMonth, nextMonth, goToToday } = useCalendar()

const monthNameEn = computed(() => getMonthName(year.value, month.value - 1, 'en'))
const monthNameZh = computed(() => getMonthName(year.value, month.value - 1, 'zh-TW'))

const daysInMonth = computed(() => getDaysInMonth(year.value, month.value - 1))
const firstDayOfWeek = computed(() => getFirstDayOfWeek(year.value, month.value - 1))

const weekDays = computed(() => {
  if (locale.value === 'zh-TW') {
    return ['一', '二', '三', '四', '五', '六', '日']
  }
  return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
})

const today = computed(() => toISODateString(new Date()))

function getDateStr(day: number): string {
  return `${year.value}-${String(month.value).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

function isDayPast(day: number): boolean {
  return getDateStr(day) < today.value
}

function isDayToday(day: number): boolean {
  return getDateStr(day) === today.value
}
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <button
        class="p-2 rounded-md text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
        @click="prevMonth"
      >
        <UIcon name="i-lucide-chevron-left" class="size-5" />
      </button>

      <div class="text-center">
        <h2 class="text-2xl sm:text-3xl font-bold text-white">
          <span v-if="locale === 'zh-TW'" class="font-serif">{{ monthNameZh }}</span>
          <span v-else>{{ monthNameEn }}</span>
        </h2>
        <p class="text-sm text-stone-400 mt-1">
          <span v-if="locale === 'zh-TW'">{{ monthNameEn }} {{ year }}</span>
          <span v-else class="font-serif">{{ monthNameZh }}</span>
          <span class="mx-1">·</span>
          {{ year }}
        </p>
      </div>

      <button
        class="p-2 rounded-md text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
        @click="nextMonth"
      >
        <UIcon name="i-lucide-chevron-right" class="size-5" />
      </button>
    </div>

    <button
      class="mb-4 text-xs text-stone-500 hover:text-stone-300 transition-colors"
      @click="goToToday"
    >
      {{ t('calendar.today') }} ↩
    </button>

    <div v-if="status === 'pending'" class="flex justify-center py-20">
      <UIcon name="i-lucide-loader-2" class="size-6 text-stone-500 animate-spin" />
    </div>

    <div v-else>
      <div class="grid grid-cols-7 gap-1 mb-1">
        <div
          v-for="day in weekDays"
          :key="day"
          class="text-center text-xs font-medium text-stone-500 py-2"
        >
          {{ day }}
        </div>
      </div>

      <div class="grid grid-cols-7 gap-1">
        <div v-for="_ in firstDayOfWeek" :key="`empty-${_}`" />

        <CalendarDayCell
          v-for="day in daysInMonth"
          :key="day"
          :day="day"
          :availability="availability?.[getDateStr(day)]"
          :is-past="isDayPast(day)"
          :is-today="isDayToday(day)"
        />
      </div>
    </div>

    <div class="mt-6 flex flex-wrap items-center gap-4 text-xs text-stone-400">
      <span class="font-medium text-stone-300">{{ t('calendar.legend') }}:</span>
      <span class="flex items-center gap-1.5">
        <span class="inline-block w-3 h-3 rounded bg-stone-700/40" />
        {{ t('calendar.available') }}
      </span>
      <span class="flex items-center gap-1.5">
        <span class="inline-block w-3 h-3 rounded bg-stone-600" />
        {{ t('calendar.booked') }}
      </span>
      <span class="flex items-center gap-1.5">
        <span class="inline-block w-3 h-3 rounded bg-stone-800/30" />
        {{ t('calendar.past') }}
      </span>
    </div>
  </div>
</template>
