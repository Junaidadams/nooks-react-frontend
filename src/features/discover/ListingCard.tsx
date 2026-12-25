import clsx from 'clsx'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { LikeButton } from '@/features/likes/LikeButton'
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
