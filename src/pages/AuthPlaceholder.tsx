import { ButtonLink } from '@/components/Button'
import { Page } from '@/components/Page'

type AuthPlaceholderProps = {
  title: string
}

export function AuthPlaceholder({ title }: AuthPlaceholderProps) {
  return (
    <Page title={title} intro="Accounts are not available yet. We are still building this part of Nooks." narrow>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/discover">Browse places</ButtonLink>
        <ButtonLink to="/" variant="secondary">
          Back to home
        </ButtonLink>
      </div>
    </Page>
  )
}
