import clsx from 'clsx'
import { Link } from 'react-router'
import logo from '@/assets/logo.png'

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label="Nooks home" className={clsx('inline-block shrink-0', className)}>
      <img src={logo} alt="Nooks" width={250} height={120} className="h-10 w-auto" />
    </Link>
  )
}
