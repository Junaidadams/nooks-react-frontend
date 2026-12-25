import { Link } from 'react-router'
import { LikeButton } from '@/features/likes/LikeButton'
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
        <LikeButton slug={listing.slug} listingId={listing.id} likeCount={listing.likeCount} size="sm" />
      </div>
      <p className="mt-0.5 text-sm text-muted">
        {listing.suburb}
        {listing.suburb && listing.ratingCount > 0 && ' · '}
        {listing.ratingCount > 0 && `★ ${listing.ratingAverage.toFixed(1)} (${listing.ratingCount})`}
      </p>
      <div className="mt-3">
        <ListingLabels listing={listing} />
      </div>
    </li>
  )
}
