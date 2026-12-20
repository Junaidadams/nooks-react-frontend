import clsx from 'clsx'
import type { ComponentProps } from 'react'

export function Skeleton({ className, ...rest }: ComponentProps<'div'>) {
  return (
    <div
      aria-hidden="true"
      className={clsx('rounded-sm bg-line motion-safe:animate-pulse', className)}
      {...rest}
    />
  )
}

type TextSkeletonProps = {
  lines?: number
  className?: string
}

export function TextSkeleton({ lines = 3, className }: TextSkeletonProps) {
  return (
    <div role="status" aria-label="Loading" className={clsx('flex flex-col gap-2', className)}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={clsx('h-4', i === lines - 1 ? 'w-2/3' : 'w-full')} />
      ))}
    </div>
  )
}

export function ListingCardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading listing"
      className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4"
    >
      <Skeleton className="h-5 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <div className="flex gap-2">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-5 w-20" />
      </div>
      <Skeleton className="h-4 w-1/3" />
    </div>
  )
}

export function MapSkeleton({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading map"
      className={clsx('min-h-64 w-full bg-line motion-safe:animate-pulse', className)}
    />
  )
}
