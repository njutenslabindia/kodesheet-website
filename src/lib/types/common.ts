export interface Instructor {
  id: string
  name: string
  avatar: string
  role: string
  bio?: string
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface SiteConfig {
  name: string
  tagline: string
  description: string
  url: string
  email: string
  social: {
    twitter?: string
    linkedin?: string
    github?: string
    youtube?: string
  }
}
