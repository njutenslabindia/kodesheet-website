import { cn } from '@/lib/utils/cn'
import Image from 'next/image'

interface AvatarProps {
  src: string
  alt: string
  size?: number
  className?: string
}

export function Avatar({ src, alt, size = 40, className }: AvatarProps) {
  return (
    <div
      className={cn('relative rounded-full overflow-hidden flex-shrink-0 bg-brand-surface', className)}
      style={{ width: size, height: size }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes={`${size}px`}
      />
    </div>
  )
}
