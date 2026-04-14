import type { EventItem } from '#shared/types'

interface EventListItem extends Omit<EventItem, 'media' | 'participants'> {
  mediaCount: number
  participantCount: number
}

export function useEvents() {
  const { data: events, status, refresh } = useFetch<EventListItem[]>('/api/events')

  const upcomingEvents = computed(() =>
    events.value?.filter(e => e.status === 'upcoming') ?? [],
  )

  const pastEvents = computed(() =>
    events.value?.filter(e => e.status === 'past') ?? [],
  )

  return { events, upcomingEvents, pastEvents, status, refresh }
}

export function useEvent(slug: MaybeRef<string>) {
  return useFetch<EventItem>(() => `/api/events/${toValue(slug)}`)
}
