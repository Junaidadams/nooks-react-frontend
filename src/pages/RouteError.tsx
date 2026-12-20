import { isRouteErrorResponse, useRouteError } from 'react-router'
import { ButtonLink } from '@/components/Button'
import { Page } from '@/components/Page'

export default function RouteError() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <Page
      title={notFound ? 'Page not found' : 'Something went wrong'}
      intro={notFound ? undefined : 'An unexpected error occurred. Please try again.'}
      narrow
    >
      <ButtonLink to="/">Back to home</ButtonLink>
    </Page>
  )
}
