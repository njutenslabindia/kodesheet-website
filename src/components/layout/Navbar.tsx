'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/ui/Button'
import { MobileMenu } from './MobileMenu'
import { useScrollPosition } from '@/hooks/useScrollPosition'
import { navItems } from '@/lib/constants/navigation'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { isScrolled } = useScrollPosition()
  const pathname = usePathname()

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 h-18',
          'bg-brand-bg/80 backdrop-blur-xl',
          'border-b border-brand-border/50',
          'transition-shadow duration-300',
          isScrolled && 'shadow-navbar',
        )}
      >
        <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg rounded-lg"
          >
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-accent to-brand-highlight flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <span className="text-brand-text font-bold text-lg tracking-tight">
              Kodesheet
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-body-sm font-medium transition-colors duration-200',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg rounded',
                  pathname === item.href
                    ? 'text-brand-text'
                    : 'text-brand-muted hover:text-brand-text',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button variant="gradient" size="sm">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className={cn(
              'lg:hidden flex flex-col gap-1.5 p-2 rounded-lg',
              'text-brand-muted hover:text-brand-text transition-colors',
              'focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg',
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <span
              className={cn(
                'block w-5 h-0.5 bg-current transition-all duration-300',
                mobileOpen && 'rotate-45 translate-y-2',
              )}
            />
            <span
              className={cn(
                'block w-5 h-0.5 bg-current transition-all duration-300',
                mobileOpen && 'opacity-0',
              )}
            />
            <span
              className={cn(
                'block w-5 h-0.5 bg-current transition-all duration-300',
                mobileOpen && '-rotate-45 -translate-y-2',
              )}
            />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={navItems}
      />
    </>
  )
}
