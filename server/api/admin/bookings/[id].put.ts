import type { Booking } from '#shared/types'

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<Partial<Booking>>(event)

  const index = store.bookings.findIndex(b => b.id === id)
  if (index === -1) {
    throw createError({ statusCode: 404, message: 'Booking not found' })
  }

  if (body.date || body.session) {
    const targetDate = body.date || store.bookings[index]!.date
    const targetSession = body.session || store.bookings[index]!.session
    const conflict = store.bookings.find(
      b => b.id !== id && b.date === targetDate && b.session === targetSession && b.status !== 'cancelled',
    )
    if (conflict) {
      throw createError({ statusCode: 409, message: `This ${targetSession} slot on ${targetDate} is already booked` })
    }
  }

  store.bookings[index] = {
    ...store.bookings[index]!,
    ...body,
    id,
    updatedAt: new Date().toISOString(),
  }

  return store.bookings[index]
})
