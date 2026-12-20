import { Badge } from '@/components/Badge'
import { HeartIcon } from '@/components/Icons'
import { categoryLabels } from './categories'
import { formatDistance } from './format'
import type { HalaalStatus } from './types'
import type { ListingCategory } from './categories'

export type ListingLabelData = {
  category: ListingCategory
  halaalStatus: HalaalStatus
  certifierShortName: string | null
  likeCount: number
  isOpenNow?: boolean | null
  distanceMeters?: number
}

export function ListingLabels({ listing }: { listing: ListingLabelData }) {
  const certified = listing.halaalStatus === 'Certified'

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {certified ? (
        <Badge tone="brand">
          Certified{listing.certifierShortName ? ` · ${listing.certifierShortName}` : ''}
        </Badge>
      ) : (
        <Badge tone="warning">Not certified</Badge>
      )}
      {listing.isOpenNow === true && <Badge tone="success">Open now</Badge>}
      {listing.isOpenNow === false && <Badge tone="danger">Closed</Badge>}
      <Badge>{categoryLabels[listing.category]}</Badge>
      {listing.distanceMeters !== undefined && (
        <span className="text-xs text-muted">{formatDistance(listing.distanceMeters)}</span>
      )}
      <span
        className="inline-flex items-center gap-1 text-xs text-muted"
        aria-label={`${listing.likeCount} likes`}
      >
        <HeartIcon className="size-3.5" />
        {listing.likeCount}
      </span>
    </div>
  )
}
