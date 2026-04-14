import type { EventItem, Booking, FaqItem } from '#shared/types'
import { mockEvents } from '#server/data/mock-events'
import { mockBookings } from '#server/data/mock-bookings'
import { mockFaq } from '#server/data/mock-faq'

interface DataStore {
  events: EventItem[]
  bookings: Booking[]
  faq: FaqItem[]
  nextEventId: number
  nextBookingId: number
  nextMediaId: number
  nextParticipantId: number
}

function createStore(): DataStore {
  return {
    events: structuredClone(mockEvents),
    bookings: structuredClone(mockBookings),
    faq: structuredClone(mockFaq),
    nextEventId: 100,
    nextBookingId: 100,
    nextMediaId: 100,
    nextParticipantId: 100,
  }
}

export const store: DataStore = createStore()
