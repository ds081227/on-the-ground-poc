export interface EventMedia {
  id: number
  type: 'image' | 'youtube' | 'instagram'
  url: string
  captionEn: string | null
  captionZh: string | null
  sortOrder: number
}

export interface EventParticipant {
  id: number
  name: string
  role: string | null
  sortOrder: number
}

export interface EventItem {
  id: number
  slug: string
  titleEn: string
  titleZh: string
  descriptionEn: string
  descriptionZh: string
  date: string
  timeStart: string
  timeEnd: string
  coverImage: string
  status: 'upcoming' | 'past' | 'draft'
  media: EventMedia[]
  participants: EventParticipant[]
  createdAt: string
  updatedAt: string
}

export interface Booking {
  id: number
  date: string
  session: 'AM' | 'PM'
  clientName: string
  eventType: string
  contactEmail: string
  contactPhone: string
  notes: string | null
  status: 'confirmed' | 'tentative' | 'cancelled'
  createdAt: string
  updatedAt: string
}

export interface DayAvailability {
  am: 'available' | 'booked'
  pm: 'available' | 'booked'
}

export type MonthAvailability = Record<string, DayAvailability>

export interface FaqItem {
  id: number
  questionEn: string
  questionZh: string
  answerEn: string
  answerZh: string
  sortOrder: number
}

export interface AdminStats {
  upcomingEventsCount: number
  bookingsThisMonth: number
  nextBookingDate: string | null
  totalEvents: number
}
