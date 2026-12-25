import { Button, ButtonLink } from '@/components/Button'
import { ListingCardSkeleton } from '@/components/Skeleton'
import { Page } from '@/components/Page'
import { useMyLikes } from '@/features/likes/hooks'
import { SearchResultCard } from '@/features/search/SearchResultCard'

export default function MyLikes() {
  const query = useMyLikes()
  const listings = query.data?.pages.flatMap((page) => page.items) ?? []

  return (
    <Page title="My likes" narrow>
      <div className="flex flex-col gap-3">
        {query.isPending && <ListingCardSkeleton />}

        {query.isError && (
          <div role="alert" className="rounded-lg border border-danger bg-danger-soft p-4 text-sm text-danger">
            <p>We could not load your likes.</p>
            <Button variant="secondary" size="sm" className="mt-3" onClick={() => query.refetch()}>
              Try again
            </Button>
          </div>
        )}

        {query.isSuccess && listings.length === 0 && (
          <div className="rounded-lg border border-line bg-surface p-4 text-sm text-muted">
            <p>You have not liked any places yet.</p>
            <ButtonLink to="/discover" size="sm" className="mt-3">
              Browse places
            </ButtonLink>
          </div>
        )}

        {listings.length > 0 && (
          <ul className="flex flex-col gap-3">
            {listings.map((listing) => (
              <SearchResultCard key={listing.id} listing={listing} />
            ))}
          </ul>
        )}

        {query.hasNextPage && (
          <Button variant="secondary" loading={query.isFetchingNextPage} onClick={() => query.fetchNextPage()}>
            Load more
          </Button>
        )}
      </div>
    </Page>
  )
}
