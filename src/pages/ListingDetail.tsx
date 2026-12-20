import { lazy, Suspense } from 'react'
import { useParams } from 'react-router'
import { ApiError } from '@/api/errors'
import { Badge } from '@/components/Badge'
import { Button, ButtonLink } from '@/components/Button'
import { MapSkeleton, TextSkeleton } from '@/components/Skeleton'
import { categoryLabels } from '@/features/discover/categories'
import { LikeButton } from '@/features/likes/LikeButton'
import { useListingLikes } from '@/features/likes/hooks'
import { likersText } from '@/features/likes/likersText'
import { ContactDetails } from '@/features/listing/ContactDetails'
import { HalaalInfo } from '@/features/listing/HalaalInfo'
import { OpeningHours } from '@/features/listing/OpeningHours'
import { ShareButton } from '@/features/listing/ShareButton'
import { useListing } from '@/features/listing/useListing'

const ListingMap = lazy(() => import('@/features/listing/ListingMap'))

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xl">{title}</h2>
      {children}
    </section>
  )
}

export default function ListingDetail() {
  const { slug = '' } = useParams()
  const listing = useListing(slug)
  const likes = useListingLikes(slug)

  if (listing.isPending) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10">
        <TextSkeleton lines={4} />
      </div>
    )
  }

  if (listing.isError) {
    const notFound = listing.error instanceof ApiError && listing.error.status === 404

    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <title>{notFound ? 'Place not found | Nooks' : 'Something went wrong | Nooks'}</title>
        <h1 className="text-3xl">{notFound ? 'Place not found' : 'We could not load this place'}</h1>
        <p className="mt-3 text-muted">
          {notFound ? 'It may have been removed or the link is wrong.' : 'Please try again.'}
        </p>
        <div className="mt-6 flex gap-3">
          {!notFound && <Button onClick={() => listing.refetch()}>Try again</Button>}
          <ButtonLink to="/discover" variant="secondary">
            Browse places
          </ButtonLink>
        </div>
      </div>
    )
  }

  const place = listing.data
  const likeCount = likes.data?.likeCount ?? place.likeCount
  const likers = likes.data?.likers ?? []

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:py-12">
      <title>{`${place.name} | Nooks`}</title>

      <header>
        <div className="flex flex-wrap items-center gap-2">
          {place.halaalStatus === 'Certified' ? (
            <Badge tone="brand">Certified{place.certifierShortName ? ` · ${place.certifierShortName}` : ''}</Badge>
          ) : (
            <Badge tone="warning">Not certified</Badge>
          )}
          {place.isOpenNow === true && <Badge tone="success">Open now</Badge>}
          {place.isOpenNow === false && <Badge tone="danger">Closed</Badge>}
          <Badge>{categoryLabels[place.category]}</Badge>
        </div>

        <h1 className="mt-3 text-3xl md:text-4xl">{place.name}</h1>

        {place.ratingCount > 0 && (
          <p className="mt-2 font-semibold">
            ★ {place.ratingAverage.toFixed(1)}
            <span className="font-normal text-muted">
              {' '}
              ({place.ratingCount} {place.ratingCount === 1 ? 'review' : 'reviews'})
            </span>
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <LikeButton slug={place.slug} listingId={place.id} likeCount={likeCount} />
          <ShareButton title={place.name} />
        </div>
        <p className="mt-3 text-sm text-muted">{likersText(likeCount, likers)}</p>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div className="flex flex-col gap-10">
          {place.description && (
            <Section title="About">
              <p className="whitespace-pre-line">{place.description}</p>
            </Section>
          )}
          <Section title="Halaal status">
            <HalaalInfo listing={place} />
          </Section>
          <Section title="Opening hours">
            <OpeningHours periods={place.openingPeriods} />
          </Section>
        </div>

        <aside className="flex flex-col gap-8">
          <Section title="Find us">
            <ContactDetails listing={place} />
          </Section>
          <div className="h-64 border border-line">
            <Suspense fallback={<MapSkeleton className="h-full" />}>
              <ListingMap latitude={place.latitude} longitude={place.longitude} name={place.name} />
            </Suspense>
          </div>
        </aside>
      </div>
    </div>
  )
}
