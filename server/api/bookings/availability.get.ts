import type { MonthAvailability } from '#shared/types'

export default defineEventHandler((event) => {
  const query = getQuery(event)
  const year = Number(query.year) || new Date().getFullYear()
  const month = Number(query.month) || new Date().getMonth() + 1

  const daysInMonth = new Date(year, month, 0).getDate()
  const availability: MonthAvailability = {}

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    const dayBookings = store.bookings.filter(
      b => b.date === dateStr && b.status !== 'cancelled',
    )

    const amBooked = dayBookings.some(b => b.session === 'AM')
    const pmBooked = dayBookings.some(b => b.session === 'PM')

    availability[dateStr] = {
      am: amBooked ? 'booked' : 'available',
      pm: pmBooked ? 'booked' : 'available',
    }
  }

  return availability
})
