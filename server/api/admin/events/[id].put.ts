import type { EventItem } from '#shared/types'

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)

  const id = Number(getRouterParam(event, 'id'))
  const body = await readBody<Partial<EventItem>>(event)

  const index = store.events.findIndex(e => e.id === id)
  if (index === -1) {
    throw createError({ statusCode: 404, message: 'Event not found' })
  }

  if (body.slug && body.slug !== store.events[index]!.slug) {
    const conflict = store.events.find(e => e.slug === body.slug && e.id !== id)
    if (conflict) {
      throw createError({ statusCode: 409, message: 'An event with this slug already exists' })
    }
  }

  const updated: EventItem = {
    ...store.events[index]!,
    ...body,
    id,
    updatedAt: new Date().toISOString(),
  }

  if (body.media) {
    updated.media = body.media.map((m, i) => ({
      ...m,
      id: m.id || store.nextMediaId++,
      sortOrder: m.sortOrder ?? i,
    }))
  }

  if (body.participants) {
    updated.participants = body.participants.map((p, i) => ({
      ...p,
      id: p.id || store.nextParticipantId++,
      sortOrder: p.sortOrder ?? i,
    }))
  }

  store.events[index] = updated
  return updated
})
