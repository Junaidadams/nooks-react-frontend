import type { ComponentProps } from 'react'
import { Link } from 'react-router'
import { buttonClasses } from './buttonClasses'
import type { StyleProps } from './buttonClasses'
import { Spinner } from './Spinner'

type ButtonProps = ComponentProps<'button'> &
  StyleProps & {
    loading?: boolean
  }

export function Button({
  variant,
  size,
  className,
  loading = false,
  disabled,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClasses({ variant, size, className })}
      {...rest}
    >
      {loading && <Spinner className="size-4" label="Working" />}
      {children}
    </button>
  )
}

type ButtonLinkProps = ComponentProps<typeof Link> & StyleProps

export function ButtonLink({ variant, size, className, ...rest }: ButtonLinkProps) {
  return <Link className={buttonClasses({ variant, size, className })} {...rest} />
}
