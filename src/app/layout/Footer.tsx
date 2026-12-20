import { Link } from 'react-router'
import { Logo } from '@/components/Logo'
import { legalLinks, mainLinks, siteInfo } from '../navigation'

function LinkColumn({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <h2 className="font-heading text-sm font-bold uppercase tracking-wide text-muted">{title}</h2>
      <ul className="mt-3 flex flex-col gap-2 text-sm">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-tint">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
          <Logo />
          <p className="max-w-xs text-sm text-muted">
            A directory of halaal places to eat in Cape Town.
          </p>
        </div>
        <LinkColumn title="Explore" links={mainLinks} />
        <LinkColumn title="Information" links={legalLinks} />
        <div>
          <h2 className="font-heading text-sm font-bold uppercase tracking-wide text-muted">Get in touch</h2>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li>
              <a href={`mailto:${siteInfo.email}`} className="hover:underline">
                {siteInfo.email}
              </a>
            </li>
            <li>{siteInfo.instagram}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-muted">
          © {new Date().getFullYear()} Nooks. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
