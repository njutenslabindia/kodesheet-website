import type { Instructor } from './common'

export type WorkshopStatus = 'upcoming' | 'live-now' | 'recording-available' | 'sold-out'

export interface Workshop {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  thumbnail: string
  instructor: Instructor
  scheduledAt: string
  durationMinutes: number
  maxAttendees: number
  registeredCount: number
  status: WorkshopStatus
  price: number
  originalPrice?: number
  tags: string[]
  topics: string[]
  recordingLink?: string
  timezone: string
  isFeatured: boolean
}
