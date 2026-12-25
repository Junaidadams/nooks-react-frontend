import clsx from 'clsx'
import { useEffect, useId, useState } from 'react'
import { NavLink } from 'react-router'
import { useAuth } from '@/features/auth/useAuth'
import { Logo } from '@/components/Logo'
import { ButtonLink } from '@/components/Button'
import { mainLinks } from '../navigation'

const linkClasses = ({ isActive }: { isActive: boolean }) =>
  clsx(
    'rounded-md px-3 py-2 text-sm font-semibold hover:bg-tint',
    isActive ? 'text-delft-blue underline decoration-2 underline-offset-8' : 'text-space-cadet',
  )

export function Navbar() {
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const { isSignedIn } = useAuth()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-ghost-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Logo />

        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 md:flex">
          {mainLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClasses}>
              {link.label}
            </NavLink>
          ))}
          {isSignedIn ? (
            <ButtonLink to="/account" size="sm" className="ml-3">
              My account
            </ButtonLink>
          ) : (
            <ButtonLink to="/login" size="sm" className="ml-3">
              Log in
            </ButtonLink>
          )}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
          className="ml-auto flex size-10 items-center justify-center rounded-md border border-line bg-surface md:hidden"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <nav
        id={menuId}
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-line bg-ghost-white px-4 py-3 md:hidden"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-1">
          {mainLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClasses} onClick={close}>
              {link.label}
            </NavLink>
          ))}
          {isSignedIn ? (
            <ButtonLink to="/account" className="mt-2" onClick={close}>
              My account
            </ButtonLink>
          ) : (
            <ButtonLink to="/login" className="mt-2" onClick={close}>
              Log in
            </ButtonLink>
          )}
        </div>
      </nav>
    </header>
  )
}
