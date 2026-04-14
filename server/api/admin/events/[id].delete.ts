export default defineEventHandler((event) => {
  requireAdminAuth(event)

  const id = Number(getRouterParam(event, 'id'))
  const index = store.events.findIndex(e => e.id === id)

  if (index === -1) {
    throw createError({ statusCode: 404, message: 'Event not found' })
  }

  store.events.splice(index, 1)
  return { success: true }
})
