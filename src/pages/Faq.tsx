import { Page } from '@/components/Page'
import { faqItems } from '@/content/faq'

export default function Faq() {
  return (
    <Page title="Frequently asked questions" narrow>
      <div className="divide-y divide-line border-y border-line">
        {faqItems.map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {item.question}
              <span aria-hidden="true" className="text-xl text-delft-blue group-open:hidden">+</span>
              <span aria-hidden="true" className="hidden text-xl text-delft-blue group-open:inline">−</span>
            </summary>
            <p className="mt-3 text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </Page>
  )
}
