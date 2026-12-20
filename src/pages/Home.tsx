import { ButtonLink } from '@/components/Button'

export default function Home() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <title>Nooks | Halaal places to eat in Cape Town</title>
      <h1 className="max-w-2xl text-4xl md:text-6xl">Halaal places to eat in Cape Town</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        Find restaurants, takeaways, cafés and bakeries near you, with their halaal certification
        shown up front.
      </p>
      <ButtonLink to="/discover" size="lg" className="mt-8">
        Find food near me
      </ButtonLink>
    </section>
  )
}
