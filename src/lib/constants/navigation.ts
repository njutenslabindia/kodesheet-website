import type { NavItem } from '../types/common'

export const navItems: NavItem[] = [
  { label: 'Courses', href: '/courses' },
  { label: 'Workshops', href: '/workshops' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
]

export const footerLinks = {
  learn: [
    { label: 'All Courses', href: '/courses' },
    { label: 'Live Workshops', href: '/workshops' },
    { label: 'Free Resources', href: '/courses?filter=free' },
    { label: 'Learning Paths', href: '/courses?filter=paths' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Contact', href: '/contact' },
    { label: 'Blog', href: '/blog' },
  ],
  support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Community', href: '/community' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
}
