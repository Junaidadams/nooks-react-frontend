import clsx from 'clsx'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { ListingLabels } from './ListingLabels'
import type { NearbyListing } from './types'

type ListingCardProps = {
  listing: NearbyListing
  selected: boolean
  onSelect: (slug: string) => void
}

export function ListingCard({ listing, selected, onSelect }: ListingCardProps) {
  const ref = useRef<HTMLLIElement>(null)

  useEffect(() => {
    if (selected) ref.current?.scrollIntoView({ block: 'nearest' })
  }, [selected])

  return (
    <li
      ref={ref}
      onClick={() => onSelect(listing.slug)}
      className={clsx(
        'cursor-pointer rounded-lg border bg-surface p-4',
        selected ? 'border-delft-blue shadow-md' : 'border-line hover:border-delft-blue',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg">
          <Link to={`/places/${listing.slug}`} className="hover:underline">
            {listing.name}
          </Link>
        </h2>
        {listing.ratingCount > 0 && (
          <p className="shrink-0 text-sm font-semibold" aria-label={`Rated ${listing.ratingAverage.toFixed(1)} out of 5`}>
            ★ {listing.ratingAverage.toFixed(1)}
            <span className="font-normal text-muted"> ({listing.ratingCount})</span>
          </p>
        )}
      </div>
      {listing.suburb && <p className="mt-0.5 text-sm text-muted">{listing.suburb}</p>}
      <div className="mt-3">
        <ListingLabels listing={listing} />
      </div>
    </li>
  )
}
