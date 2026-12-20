import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { Button, ButtonLink } from '@/components/Button'
import { Field } from '@/components/Field'
import { ListingCardSkeleton } from '@/components/Skeleton'
import { categoryLabels, listingCategories } from '@/features/discover/categories'
import type { ListingCategory } from '@/features/discover/categories'
import { SearchForm } from '@/features/search/SearchForm'
import { SearchResultCard } from '@/features/search/SearchResultCard'
import { useSearchListings } from '@/features/search/useSearchListings'

const selectClasses = 'block h-10 w-full rounded-md border border-line bg-surface px-3 text-sm'

export default function Search() {
  const [params, setParams] = useSearchParams()
  const term = (params.get('q') ?? '').trim()
  const categoryParam = params.get('category')
  const category = listingCategories.find((value) => value === categoryParam) ?? null
  const includeNotCertified = params.get('notCertified') === '1'
  const filters = useMemo(() => ({ category, includeNotCertified }), [category, includeNotCertified])

  const query = useSearchListings(term, filters)
  const results = useMemo(() => query.data?.pages.flatMap((page) => page.items) ?? [], [query.data])
  const totalCount = query.data?.pages[0]?.totalCount ?? 0

  const update = (next: { q?: string; category?: ListingCategory | null; notCertified?: boolean }) => {
    const nextParams = new URLSearchParams(params)
    if (next.q !== undefined) nextParams.set('q', next.q)
    if (next.category !== undefined) {
      if (next.category) nextParams.set('category', next.category)
      else nextParams.delete('category')
    }
    if (next.notCertified !== undefined) {
      if (next.notCertified) nextParams.set('notCertified', '1')
      else nextParams.delete('notCertified')
    }
    setParams(nextParams, { replace: true })
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:py-12">
      <title>{term ? `${term} | Search | Nooks` : 'Search | Nooks'}</title>
      <h1 className="text-3xl">Search</h1>
      <div className="mt-6 flex flex-col gap-4">
        <SearchForm key={term} initialValue={term} onSubmit={(value) => update({ q: value })} autoFocus={!term} />
        <div className="grid grid-cols-2 items-end gap-3">
          <Field label="Category">
            {(props) => (
              <select
                {...props}
                className={selectClasses}
                value={category ?? ''}
                onChange={(event) => update({ category: (event.target.value || null) as ListingCategory | null })}
              >
                <option value="">All</option>
                {listingCategories.map((value) => (
                  <option key={value} value={value}>
                    {categoryLabels[value]}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <label className="flex h-10 items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="size-4 accent-delft-blue"
              checked={includeNotCertified}
              onChange={(event) => update({ notCertified: event.target.checked })}
            />
            Include not certified
          </label>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3" aria-live="polite">
        {!term && <p className="text-muted">Search for a place by name or suburb.</p>}

        {term.length === 1 && <p className="text-muted">Type at least 2 characters.</p>}

        {query.isPending && term.length >= 2 && (
          <>
            <ListingCardSkeleton />
            <ListingCardSkeleton />
            <ListingCardSkeleton />
          </>
        )}

        {query.isError && (
          <div role="alert" className="rounded-lg border border-danger bg-danger-soft p-4 text-sm text-danger">
            <p>We could not search right now.</p>
            <Button variant="secondary" size="sm" className="mt-3" onClick={() => query.refetch()}>
              Try again
            </Button>
          </div>
        )}

        {query.isSuccess && results.length === 0 && (
          <div className="rounded-lg border border-line bg-surface p-4 text-sm text-muted">
            <p>No places match “{term}”.</p>
            <ButtonLink to="/discover" variant="secondary" size="sm" className="mt-3">
              Browse places near you
            </ButtonLink>
          </div>
        )}

        {results.length > 0 && (
          <>
            <p className="text-sm text-muted">
              {totalCount} {totalCount === 1 ? 'place' : 'places'} for “{term}”
            </p>
            <ul className="flex flex-col gap-3">
              {results.map((listing) => (
                <SearchResultCard key={listing.id} listing={listing} />
              ))}
            </ul>
            {query.hasNextPage && (
              <Button variant="secondary" loading={query.isFetchingNextPage} onClick={() => query.fetchNextPage()}>
                Load more
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
