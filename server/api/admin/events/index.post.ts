import type { EventItem } from '#shared/types'

export default defineEventHandler(async (event) => {
  requireAdminAuth(event)

  const body = await readBody<Partial<EventItem>>(event)

  if (!body.titleEn || !body.titleZh || !body.date) {
    throw createError({ statusCode: 400, message: 'Missing required fields: titleEn, titleZh, date' })
  }

  const slug = body.slug || body.titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  if (store.events.find(e => e.slug === slug)) {
    throw createError({ statusCode: 409, message: 'An event with this slug already exists' })
  }

  const now = new Date().toISOString()
  const newEvent: EventItem = {
    id: store.nextEventId++,
    slug,
    titleEn: body.titleEn,
    titleZh: body.titleZh,
    descriptionEn: body.descriptionEn || '',
    descriptionZh: body.descriptionZh || '',
    date: body.date,
    timeStart: body.timeStart || '10:00',
    timeEnd: body.timeEnd || '18:00',
    coverImage: body.coverImage || 'https://picsum.photos/seed/otg-new/1200/800',
    status: body.status || 'draft',
    media: (body.media || []).map((m, i) => ({
      ...m,
      id: store.nextMediaId++,
      sortOrder: m.sortOrder ?? i,
    })),
    participants: (body.participants || []).map((p, i) => ({
      ...p,
      id: store.nextParticipantId++,
      sortOrder: p.sortOrder ?? i,
    })),
    createdAt: now,
    updatedAt: now,
  }

  store.events.push(newEvent)
  return newEvent
})
