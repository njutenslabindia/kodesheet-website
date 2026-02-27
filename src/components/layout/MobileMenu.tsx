'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/ui/Button'
import type { NavItem } from '@/lib/types/common'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  navItems: NavItem[]
}

export function MobileMenu({ isOpen, onClose, navItems }: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <div
      className={cn(
        'fixed inset-0 z-40 lg:hidden transition-all duration-300',
        isOpen ? 'visible' : 'invisible',
      )}
      aria-modal="true"
      role="dialog"
      aria-label="Mobile navigation"
    >
      {/* Backdrop */}
      <div
        className={cn(
          'absolute inset-0 bg-brand-bg/90 backdrop-blur-xl transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0',
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu panel */}
      <nav
        className={cn(
          'absolute inset-x-0 top-[72px] bottom-0 flex flex-col px-6 pt-10 pb-8',
          'transition-all duration-300',
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4',
        )}
      >
        <ul className="space-y-2 flex-1">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onClose}
                className={cn(
                  'block py-4 text-[1.5rem] font-semibold text-brand-text',
                  'hover:text-brand-accent transition-colors duration-200',
                  'focus-visible:outline-none focus-visible:text-brand-accent',
                )}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-4 mt-8">
          <Link href="/login" onClick={onClose}>
            <Button variant="outline" size="lg" className="w-full">
              Sign In
            </Button>
          </Link>
          <Link href="/signup" onClick={onClose}>
            <Button variant="gradient" size="lg" className="w-full">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>
    </div>
  )
}
