import { Flame } from 'lucide-react'
import { cn } from '@/lib/utils'

type LogoProps = {
  showWordmark?: boolean
  className?: string
}

export function Logo({ showWordmark = true, className }: LogoProps) {
  return (
    <div className={cn('inline-flex items-center gap-3', className)}>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-dark shadow-lg shadow-primary/30">
        <Flame className="h-6 w-6 text-white" strokeWidth={2.25} />
      </span>
      {showWordmark && (
        <span className="text-xl font-bold tracking-tight text-ink">HeatHabit</span>
      )}
    </div>
  )
}