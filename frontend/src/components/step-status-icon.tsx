import {
  CircleAlert,
  CircleCheck,
  CircleDashed,
  LoaderCircle,
  type LucideIcon,
} from 'lucide-react'

import { cn } from '@/lib/utils'
import type { StepStatus } from '@/types/pipeline'

const STATUS_ICONS: Record<StepStatus, LucideIcon> = {
  idle: CircleDashed,
  loading: LoaderCircle,
  success: CircleCheck,
  error: CircleAlert,
}

interface StepStatusIconProps {
  status: StepStatus
  className?: string
}

export const StepStatusIcon = ({ status, className }: StepStatusIconProps) => {
  const Icon = STATUS_ICONS[status]
  return (
    <Icon
      className={cn(
        'size-4',
        status === 'idle' && 'text-muted-foreground',
        status === 'loading' && 'animate-spin text-primary',
        status === 'success' && 'text-emerald-600',
        status === 'error' && 'text-destructive',
        className,
      )}
    />
  )
}
