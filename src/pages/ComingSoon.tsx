import { ButtonLink } from '@/components/Button'
import { Page } from '@/components/Page'

export function ComingSoon({ title }: { title: string }) {
  return (
    <Page title={title} intro="This part of Nooks is still being built." narrow>
      <ButtonLink to="/" variant="secondary">
        Back to home
      </ButtonLink>
    </Page>
  )
}
