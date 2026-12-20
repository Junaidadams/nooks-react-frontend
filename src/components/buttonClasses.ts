import clsx from 'clsx'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

export type StyleProps = {
  variant?: Variant
  size?: Size
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-delft-blue text-ghost-white hover:bg-space-cadet',
  secondary: 'border border-delft-blue bg-surface text-delft-blue hover:bg-tint',
  ghost: 'text-delft-blue hover:bg-tint',
}

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
}

export function buttonClasses({ variant = 'primary', size = 'md', className }: StyleProps) {
  return clsx(base, variants[variant], sizes[size], className)
}
