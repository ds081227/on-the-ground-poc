import type { Booking } from '#shared/types'

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)

  const body = await readBody<Partial<Booking>>(event)

  if (!body.date || !body.session || !body.clientName || !body.eventType) {
    throw createError({ statusCode: 400, message: 'Missing required fields: date, session, clientName, eventType' })
  }

  const existing = store.bookings.find(
    b => b.date === body.date && b.session === body.session && b.status !== 'cancelled',
  )
  if (existing) {
    throw createError({ statusCode: 409, message: `This ${body.session} slot on ${body.date} is already booked` })
  }

  const now = new Date().toISOString()
  const booking: Booking = {
    id: store.nextBookingId++,
    date: body.date,
    session: body.session,
    clientName: body.clientName,
    eventType: body.eventType,
    contactEmail: body.contactEmail || '',
    contactPhone: body.contactPhone || '',
    notes: body.notes || null,
    status: body.status || 'confirmed',
    createdAt: now,
    updatedAt: now,
  }

  store.bookings.push(booking)
  return booking
})
