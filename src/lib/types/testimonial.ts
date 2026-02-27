export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  avatar: string
  content: string
  rating: number
  courseTitle?: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  avatar: string
  bio: string
  social: {
    twitter?: string
    linkedin?: string
    github?: string
  }
}
