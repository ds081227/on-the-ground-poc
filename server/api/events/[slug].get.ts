export default defineEventHandler((event) => {
  const slug = getRouterParam(event, 'slug')

  const eventItem = store.events.find(e => e.slug === slug)

  if (!eventItem) {
    throw createError({ statusCode: 404, message: 'Event not found' })
  }

  return eventItem
})
