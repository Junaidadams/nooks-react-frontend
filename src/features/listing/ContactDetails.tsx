import type { Listing } from './types'

function isWebAddress(value: string) {
  return value.startsWith('http://') || value.startsWith('https://')
}

export function ContactDetails({ listing }: { listing: Listing }) {
  const address = [listing.addressLine, listing.suburb].filter(Boolean).join(', ')
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${listing.latitude},${listing.longitude}`

  return (
    <dl className="flex flex-col gap-4">
      {address && (
        <div>
          <dt className="text-sm font-semibold text-muted">Address</dt>
          <dd>
            {address}
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="block text-delft-blue underline">
              Get directions
            </a>
          </dd>
        </div>
      )}
      {listing.phone && (
        <div>
          <dt className="text-sm font-semibold text-muted">Phone</dt>
          <dd>
            <a href={`tel:${listing.phone}`} className="text-delft-blue underline">
              {listing.phone}
            </a>
          </dd>
        </div>
      )}
      {listing.email && (
        <div>
          <dt className="text-sm font-semibold text-muted">Email</dt>
          <dd>
            <a href={`mailto:${listing.email}`} className="text-delft-blue underline">
              {listing.email}
            </a>
          </dd>
        </div>
      )}
      {listing.website && isWebAddress(listing.website) && (
        <div>
          <dt className="text-sm font-semibold text-muted">Website</dt>
          <dd>
            <a href={listing.website} target="_blank" rel="noopener noreferrer" className="break-all text-delft-blue underline">
              {listing.website}
            </a>
          </dd>
        </div>
      )}
    </dl>
  )
}
