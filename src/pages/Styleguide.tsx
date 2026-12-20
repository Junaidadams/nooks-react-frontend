import { Badge } from '@/components/Badge'
import { Button, ButtonLink } from '@/components/Button'
import { Field, Input, Textarea } from '@/components/Field'
import { ListingCardSkeleton, MapSkeleton, TextSkeleton } from '@/components/Skeleton'
import { Spinner } from '@/components/Spinner'
import { Page } from '@/components/Page'

const swatches = [
  ['delft-blue', 'bg-delft-blue'],
  ['space-cadet', 'bg-space-cadet'],
  ['ghost-white', 'bg-ghost-white border border-line'],
  ['periwinkle', 'bg-periwinkle'],
  ['tint', 'bg-tint'],
  ['line', 'bg-line'],
  ['muted', 'bg-muted'],
] as const

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-6">
      <h2 className="mb-4 text-xl">{title}</h2>
      {children}
    </section>
  )
}

export default function Styleguide() {
  return (
    <Page title="Styleguide">
      <Block title="Colour">
        <div className="flex flex-wrap gap-3">
          {swatches.map(([name, classes]) => (
            <div key={name} className="w-28">
              <div className={`h-14 rounded-md ${classes}`} />
              <p className="mt-1 text-xs">{name}</p>
            </div>
          ))}
        </div>
      </Block>
      <Block title="Type">
        <h1 className="text-4xl">Heading one</h1>
        <h2 className="mt-2 text-2xl">Heading two</h2>
        <p className="mt-2">Body copy in Poppins. The quick brown fox jumps over the lazy dog.</p>
        <p className="mt-2 text-muted">Muted body copy for supporting text.</p>
      </Block>
      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button loading>Saving</Button>
          <Button disabled>Disabled</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <ButtonLink to="/">Link button</ButtonLink>
        </div>
      </Block>
      <Block title="Inputs">
        <div className="grid max-w-md gap-4">
          <Field label="Name" hint="As you want it shown.">
            {(props) => <Input placeholder="Your name" {...props} />}
          </Field>
          <Field label="Email" error="Enter a valid email address.">
            {(props) => <Input type="email" defaultValue="nope" {...props} />}
          </Field>
          <Field label="Message">{(props) => <Textarea {...props} />}</Field>
        </div>
      </Block>
      <Block title="Badges">
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge tone="brand">MJC</Badge>
          <Badge tone="success">Open now</Badge>
          <Badge tone="warning">Not certified</Badge>
          <Badge tone="danger">Closed</Badge>
        </div>
      </Block>
      <Block title="Loading">
        <div className="flex items-center gap-4">
          <Spinner />
          <TextSkeleton className="w-64" />
        </div>
        <div className="mt-4 grid max-w-md gap-4">
          <ListingCardSkeleton />
          <MapSkeleton className="h-40" />
        </div>
      </Block>
    </Page>
  )
}
