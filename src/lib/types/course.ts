import type { Instructor } from './common'

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced'
export type CourseCategory = 'frontend' | 'backend' | 'fullstack' | 'devops' | 'ai-ml' | 'mobile'
export type CourseStatus = 'new' | 'bestseller' | 'updated'

export interface Course {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  thumbnail: string
  level: CourseLevel
  category: CourseCategory
  status: CourseStatus
  instructor: Instructor
  durationHours: number
  lessons: number
  students: number
  rating: number
  reviewCount: number
  tags: string[]
  price: number
  originalPrice?: number
  isFeatured: boolean
  updatedAt: string
}
