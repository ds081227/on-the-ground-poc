import type { MonthAvailability } from '#shared/types'

export function useCalendar() {
  const currentDate = ref(new Date())

  const year = computed(() => currentDate.value.getFullYear())
  const month = computed(() => currentDate.value.getMonth() + 1)

  const { data: availability, status, refresh } = useFetch<MonthAvailability>(
    () => `/api/bookings/availability?year=${year.value}&month=${month.value}`,
    { watch: [year, month] },
  )

  function prevMonth() {
    const d = new Date(currentDate.value)
    d.setMonth(d.getMonth() - 1)
    currentDate.value = d
  }

  function nextMonth() {
    const d = new Date(currentDate.value)
    d.setMonth(d.getMonth() + 1)
    currentDate.value = d
  }

  function goToToday() {
    currentDate.value = new Date()
  }

  return {
    currentDate,
    year,
    month,
    availability,
    status,
    refresh,
    prevMonth,
    nextMonth,
    goToToday,
  }
}
