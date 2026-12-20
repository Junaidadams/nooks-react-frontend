import clsx from 'clsx'
import { lazy, Suspense, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'
import { Button } from '@/components/Button'
import { LocateIcon } from '@/components/Icons'
import { ListingCardSkeleton, MapSkeleton } from '@/components/Skeleton'
import { Filters } from '@/features/discover/Filters'
import { ListingCard } from '@/features/discover/ListingCard'
import { parseFilters, serializeFilters } from '@/features/discover/filterParams'
import type { DiscoverFilters } from '@/features/discover/filterParams'
import { useMediaQuery } from '@/features/discover/useMediaQuery'
import { useNearbyListings } from '@/features/discover/useNearbyListings'
import { useDiscoverLocation } from '@/features/discover/useUserLocation'
import { AddressSearch } from '@/features/geocode/AddressSearch'
import { SearchForm } from '@/features/search/SearchForm'

const DiscoverMap = lazy(() => import('@/features/discover/DiscoverMap'))

type View = 'list' | 'map'

export default function Discover() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => parseFilters(params), [params])
  const { origin, label, status, locate, selectAddress, dropPin } = useDiscoverLocation()
  const [pinMode, setPinMode] = useState(false)
  const [view, setView] = useState<View>('list')
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  const query = useNearbyListings(origin, filters)
  const listings = useMemo(() => query.data?.pages.flatMap((page) => page.items) ?? [], [query.data])
  const totalCount = query.data?.pages[0]?.totalCount ?? 0
  const fitKey = `${origin.latitude}|${origin.longitude}|${params.toString()}`

  const showList = isDesktop || view === 'list'
  const showMap = isDesktop || view === 'map'

  const updateFilters = (next: DiscoverFilters) => {
    setSelectedSlug(null)
    setParams(serializeFilters(next), { replace: true })
  }

  const handleSelect = (slug: string) => setSelectedSlug(slug)

  const handleAddress = (result: Parameters<typeof selectAddress>[0]) => {
    setSelectedSlug(null)
    selectAddress(result)
  }

  const handlePinMode = () => {
    setPinMode((value) => !value)
    setView('map')
  }

  const handlePick = (coordinates: Parameters<typeof dropPin>[0]) => {
    setSelectedSlug(null)
    setPinMode(false)
    dropPin(coordinates)
  }

  return (
    <div className="lg:grid lg:grid-cols-[28rem_1fr]">
      <title>Discover | Nooks</title>
      <section
        aria-label="Listings"
        className="flex flex-col gap-4 px-4 py-4 lg:h-[calc(100dvh-4rem)] lg:overflow-y-auto"
      >
        <h1 className="text-2xl">Discover</h1>

        <SearchForm />

        <div className="flex flex-col gap-2">
          <p className="text-sm text-muted" role="status">
            {status === 'denied' && 'We could not get your location. '}
            {status === 'unsupported' && 'Your browser does not support location. '}
            Showing places near {label}.
          </p>
          <details className="border border-line bg-surface">
            <summary className="cursor-pointer px-3 py-2 text-sm font-semibold">Change location</summary>
            <div className="flex flex-col gap-4 border-t border-line p-3">
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={locate} loading={status === 'locating'}>
                  {status !== 'locating' && <LocateIcon />}
                  Use my location
                </Button>
                <Button variant={pinMode ? 'primary' : 'secondary'} size="sm" aria-pressed={pinMode} onClick={handlePinMode}>
                  Drop a pin on the map
                </Button>
              </div>
              {pinMode && <p className="text-sm text-muted">Tap or click the map to set your search location.</p>}
              <AddressSearch onSelect={handleAddress} />
            </div>
          </details>
        </div>

        <Filters filters={filters} onChange={updateFilters} />

        <div className="grid grid-cols-2 gap-px border border-line bg-line lg:hidden">
          {(['list', 'map'] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={view === option}
              onClick={() => setView(option)}
              className={clsx(
                'h-10 text-sm font-semibold capitalize',
                view === option ? 'bg-delft-blue text-ghost-white' : 'bg-surface text-delft-blue',
              )}
            >
              {option}
            </button>
          ))}
        </div>

        {showList && (
          <div className="flex flex-col gap-3">
            {query.isPending && (
              <>
                <ListingCardSkeleton />
                <ListingCardSkeleton />
                <ListingCardSkeleton />
              </>
            )}

            {query.isError && (
              <div role="alert" className="rounded-lg border border-danger bg-danger-soft p-4 text-sm text-danger">
                <p>We could not load places right now.</p>
                <Button variant="secondary" size="sm" className="mt-3" onClick={() => query.refetch()}>
                  Try again
                </Button>
              </div>
            )}

            {query.isSuccess && listings.length === 0 && (
              <p className="rounded-lg border border-line bg-surface p-4 text-sm text-muted">
                No places found. Try a larger distance or include places that are not certified.
              </p>
            )}

            {listings.length > 0 && (
              <>
                <p className="text-sm text-muted">
                  Showing {listings.length} of {totalCount}, nearest first
                </p>
                <ul className="flex flex-col gap-3">
                  {listings.map((listing) => (
                    <ListingCard
                      key={listing.id}
                      listing={listing}
                      selected={listing.slug === selectedSlug}
                      onSelect={handleSelect}
                    />
                  ))}
                </ul>
                {query.hasNextPage && (
                  <Button
                    variant="secondary"
                    loading={query.isFetchingNextPage}
                    onClick={() => query.fetchNextPage()}
                  >
                    Load more
                  </Button>
                )}
              </>
            )}
          </div>
        )}
      </section>

      {showMap && (
        <section
          aria-label="Map"
          className="h-[calc(100dvh-4rem)] lg:sticky lg:top-16"
        >
          <Suspense fallback={<MapSkeleton className="h-full" />}>
            <DiscoverMap
              origin={origin}
              listings={listings}
              selectedSlug={selectedSlug}
              fitKey={fitKey}
              onSelect={handleSelect}
              pinMode={pinMode}
              onPickLocation={handlePick}
            />
          </Suspense>
        </section>
      )}
    </div>
  )
}
