export default defineEventHandler((event) => {
  requireAdminAuth(event)

  const id = Number(getRouterParam(event, 'id'))
  const index = store.bookings.findIndex(b => b.id === id)

  if (index === -1) {
    throw createError({ statusCode: 404, message: 'Booking not found' })
  }

  store.bookings.splice(index, 1)
  return { success: true }
})
