import { ButtonLink } from '@/components/Button'
import { Page } from '@/components/Page'

export default function NotFound() {
  return (
    <Page title="Page not found" intro="The page you are looking for does not exist or has moved." narrow>
      <ButtonLink to="/">Back to home</ButtonLink>
    </Page>
  )
}
