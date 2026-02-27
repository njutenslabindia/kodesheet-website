'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils/cn'

const categories = [
  { value: 'all', label: 'All Courses' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'fullstack', label: 'Full-Stack' },
  { value: 'devops', label: 'DevOps' },
  { value: 'ai-ml', label: 'AI & ML' },
  { value: 'mobile', label: 'Mobile' },
]

const levels = [
  { value: 'all', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'advanced', label: 'Advanced' },
]

interface CourseFiltersProps {
  onCategoryChange: (category: string) => void
  onLevelChange: (level: string) => void
}

export function CourseFilters({ onCategoryChange, onLevelChange }: CourseFiltersProps) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeLevel, setActiveLevel] = useState('all')

  const handleCategory = (value: string) => {
    setActiveCategory(value)
    onCategoryChange(value)
  }

  const handleLevel = (value: string) => {
    setActiveLevel(value)
    onLevelChange(value)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => handleCategory(cat.value)}
            className={cn(
              'px-4 py-2 rounded-xl text-body-sm font-medium transition-all duration-200',
              'focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg',
              activeCategory === cat.value
                ? 'bg-brand-accent text-white'
                : 'bg-brand-surface border border-brand-border text-brand-muted hover:text-brand-text hover:border-brand-accent/50',
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {levels.map((level) => (
          <button
            key={level.value}
            onClick={() => handleLevel(level.value)}
            className={cn(
              'px-4 py-2 rounded-xl text-body-sm font-medium transition-all duration-200',
              'focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg',
              activeLevel === level.value
                ? 'bg-brand-surface border border-brand-accent text-brand-accent'
                : 'bg-brand-surface border border-brand-border text-brand-muted hover:text-brand-text hover:border-brand-accent/50',
            )}
          >
            {level.label}
          </button>
        ))}
      </div>
    </div>
  )
}
