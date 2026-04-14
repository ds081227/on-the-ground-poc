export default defineEventHandler((event) => {
  const query = getQuery(event)
  const status = query.status as string | undefined

  let events = store.events

  if (status && (status === 'upcoming' || status === 'past' || status === 'draft')) {
    events = events.filter(e => e.status === status)
  }

  events = [...events].sort((a, b) => {
    if (a.status === 'upcoming' && b.status !== 'upcoming') return -1
    if (a.status !== 'upcoming' && b.status === 'upcoming') return 1
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })

  return events.map(({ media, participants, ...rest }) => ({
    ...rest,
    mediaCount: media.length,
    participantCount: participants.length,
  }))
})
