import { Page } from '@/components/Page'
import type { LegalSection } from '@/content/legal'

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <Page title={title} narrow>
      <ol className="flex list-decimal flex-col gap-6 pl-5 marker:font-semibold">
        {sections.map((section) => (
          <li key={section.heading}>
            <h2 className="text-lg">{section.heading}</h2>
            <p className="mt-1 text-muted">{section.text}</p>
          </li>
        ))}
      </ol>
    </Page>
  )
}
