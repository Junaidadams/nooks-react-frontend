import { siteInfo } from '@/app/navigation'
import { Page } from '@/components/Page'

export default function Contact() {
  return (
    <Page
      title="Contact us"
      intro="Questions, feedback, a place we are missing or something that looks wrong? Get in touch."
      narrow
    >
      <dl className="divide-y divide-line border-y border-line">
        <div className="py-4">
          <dt className="text-sm font-semibold text-muted">Email</dt>
          <dd className="mt-1">
            <a href={`mailto:${siteInfo.email}`} className="font-semibold text-delft-blue underline">
              {siteInfo.email}
            </a>
          </dd>
        </div>
        <div className="py-4">
          <dt className="text-sm font-semibold text-muted">Instagram</dt>
          <dd className="mt-1">{siteInfo.instagram}</dd>
        </div>
      </dl>
    </Page>
  )
}
