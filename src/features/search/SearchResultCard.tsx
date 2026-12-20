import { Link } from 'react-router'
import { ListingLabels } from '@/features/discover/ListingLabels'
import type { SearchListing } from './api'

export function SearchResultCard({ listing }: { listing: SearchListing }) {
  return (
    <li className="rounded-lg border border-line bg-surface p-4 hover:border-delft-blue">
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
