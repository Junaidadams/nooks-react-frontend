import { Page } from '@/components/Page'

const sections = [
  {
    heading: 'About us',
    text: 'Food brings people together, and in Cape Town sharing a meal is about heritage, connection and tradition. From freshly baked koesisters on a Sunday morning to a hearty akhni shared with family, halaal food is at the heart of the city.',
  },
  {
    heading: 'Our goal',
    text: 'Nooks makes it easier for locals and visitors to discover halaal places to eat in Cape Town. Whether you want a classic gatsby, a plate of biryani or a modern take on traditional flavours, Nooks connects you to restaurants, cafés and food vendors near you.',
  },
  {
    heading: 'Halaal certification',
    text: 'We take authenticity seriously. Certified places show who certified them, and we record when each listing was last verified. Places that are Muslim-owned but not certified are marked "Not certified" so you can decide for yourself.',
  },
]

export default function About() {
  return (
    <Page title="About Nooks" narrow>
      <div className="flex flex-col gap-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl">{section.heading}</h2>
            <p className="mt-2 text-muted">{section.text}</p>
          </section>
        ))}
      </div>
    </Page>
  )
}
