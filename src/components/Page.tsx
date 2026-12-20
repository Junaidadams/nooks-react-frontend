import clsx from 'clsx'
import type { ReactNode } from 'react'

type PageProps = {
  title: string
  intro?: string
  narrow?: boolean
  children?: ReactNode
}

export function Page({ title, intro, narrow = false, children }: PageProps) {
  return (
    <div className={clsx('mx-auto px-4 py-10 md:py-16', narrow ? 'max-w-3xl' : 'max-w-6xl')}>
      <title>{`${title} | Nooks`}</title>
      <h1 className="text-3xl md:text-4xl">{title}</h1>
      {intro && <p className="mt-3 max-w-2xl text-lg text-muted">{intro}</p>}
      <div className="mt-8">{children}</div>
    </div>
  )
}
