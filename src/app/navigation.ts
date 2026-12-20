export type NavLinkItem = {
  label: string
  to: string
}

export const mainLinks: NavLinkItem[] = [
  { label: 'Discover', to: '/discover' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const legalLinks: NavLinkItem[] = [
  { label: 'FAQ', to: '/faq' },
  { label: 'Privacy policy', to: '/privacy' },
  { label: 'Terms of service', to: '/terms' },
]

export const siteInfo = {
  name: 'Nooks',
  email: 'hello@nooks.co.za',
  instagram: '@nooks_socials',
}
