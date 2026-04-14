import type { AdminStats } from '#shared/types'

export default defineEventHandler((event): AdminStats => {
  requireAdminAuth(event)

  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  const upcomingEventsCount = store.events.filter(e => e.status === 'upcoming').length

  const bookingsThisMonth = store.bookings.filter((b) => {
    const bookingDate = new Date(b.date + 'T00:00:00')
    return bookingDate.getMonth() === currentMonth
      && bookingDate.getFullYear() === currentYear
      && b.status !== 'cancelled'
  }).length

  const futureBookings = store.bookings
    .filter(b => new Date(b.date + 'T00:00:00') >= now && b.status !== 'cancelled')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  const nextBookingDate = futureBookings.length > 0 ? futureBookings[0]!.date : null

  return {
    upcomingEventsCount,
    bookingsThisMonth,
    nextBookingDate,
    totalEvents: store.events.length,
  }
})
