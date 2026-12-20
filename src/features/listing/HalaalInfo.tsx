import { Badge } from '@/components/Badge'
import { formatDate, isInThePast } from './dates'
import type { Listing } from './types'

export function HalaalInfo({ listing }: { listing: Listing }) {
  const isCertified = listing.halaalStatus === 'Certified'
  const certifier = listing.certifierName ?? listing.certifierShortName
  const expired = listing.certificateExpiresOn ? isInThePast(listing.certificateExpiresOn) : false

  return (
    <div className="flex flex-col gap-3">
      {isCertified ? (
        <p>
          <Badge tone="brand">Certified</Badge>
          {certifier && <span className="ml-2">Certified by {certifier}.</span>}
        </p>
      ) : (
        <p>
          <Badge tone="warning">Not certified</Badge>
          <span className="ml-2">This place has not been certified by a halaal authority.</span>
        </p>
      )}

      {isCertified && listing.certificateExpiresOn && (
        <p className={expired ? 'text-danger' : 'text-muted'}>
          {expired ? 'Certificate expired on' : 'Certificate valid until'} {formatDate(listing.certificateExpiresOn)}.
        </p>
      )}

      {listing.halaalNote && <p>{listing.halaalNote}</p>}

      <p className="text-sm text-muted">
        {listing.lastVerifiedAt
          ? `Last verified on ${formatDate(listing.lastVerifiedAt)}.`
          : 'This listing has not been verified yet.'}
      </p>
    </div>
  )
}
