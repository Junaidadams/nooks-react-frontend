import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster/dist/MarkerCluster.css'
import L from 'leaflet'
import { useEffect, useRef } from 'react'
import { CircleMarker, MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import MarkerClusterGroup from 'react-leaflet-cluster'
import type { Coordinates, NearbyListing } from './types'

type DiscoverMapProps = {
  origin: Coordinates
  listings: NearbyListing[]
  selectedSlug: string | null
  fitKey: string
  onSelect: (slug: string) => void
  pinMode: boolean
  onPickLocation: (coordinates: Coordinates) => void
}

function pinIcon(listing: NearbyListing, selected: boolean) {
  const tone = listing.halaalStatus === 'Certified' ? 'map-pin' : 'map-pin map-pin-uncertified'
  const size = selected ? 26 : 20
  return L.divIcon({
    className: '',
    html: `<span class="${tone}${selected ? ' map-pin-selected' : ''}"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  })
}

function clusterIcon(cluster: { getChildCount(): number }) {
  return L.divIcon({
    className: '',
    html: `<span class="map-cluster">${cluster.getChildCount()}</span>`,
    iconSize: [36, 36],
  })
}

type ControllerProps = Pick<DiscoverMapProps, 'origin' | 'listings' | 'selectedSlug' | 'fitKey'>

function PinDropHandler({ enabled, onPick }: { enabled: boolean; onPick: DiscoverMapProps['onPickLocation'] }) {
  useMapEvents({
    click(event) {
      if (enabled) onPick({ latitude: event.latlng.lat, longitude: event.latlng.lng })
    },
  })
  return null
}

function MapController({ origin, listings, selectedSlug, fitKey }: ControllerProps) {
  const map = useMap()
  const fittedKey = useRef<string | null>(null)

  useEffect(() => {
    if (fittedKey.current === fitKey) return
    const points: L.LatLngTuple[] = [[origin.latitude, origin.longitude]]
    listings.forEach((listing) => points.push([listing.latitude, listing.longitude]))
    if (listings.length === 0 && fittedKey.current !== null) return
    map.fitBounds(L.latLngBounds(points), { padding: [32, 32], maxZoom: 15, animate: false })
    fittedKey.current = fitKey
  }, [map, origin, listings, fitKey])

  useEffect(() => {
    const selected = listings.find((listing) => listing.slug === selectedSlug)
    if (selected) map.panTo([selected.latitude, selected.longitude], { animate: false })
  }, [map, listings, selectedSlug])

  return null
}

export default function DiscoverMap(props: DiscoverMapProps) {
  const { origin, listings, selectedSlug, fitKey, onSelect, pinMode, onPickLocation } = props

  return (
    <MapContainer
      center={[origin.latitude, origin.longitude]}
      zoom={13}
      scrollWheelZoom
      zoomAnimation={false}
      className={pinMode ? 'size-full pin-mode' : 'size-full'}
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        maxZoom={19}
      />
      <CircleMarker
        center={[origin.latitude, origin.longitude]}
        radius={7}
        pathOptions={{ color: '#fafaff', weight: 2, fillColor: '#1e2749', fillOpacity: 1 }}
      />
      <MarkerClusterGroup
        chunkedLoading
        animate={false}
        showCoverageOnHover={false}
        iconCreateFunction={clusterIcon}
      >
        {listings.map((listing) => (
          <Marker
            key={listing.id}
            position={[listing.latitude, listing.longitude]}
            icon={pinIcon(listing, listing.slug === selectedSlug)}
            title={listing.name}
            eventHandlers={{ click: () => onSelect(listing.slug) }}
          />
        ))}
      </MarkerClusterGroup>
      <PinDropHandler enabled={pinMode} onPick={onPickLocation} />
      <MapController origin={origin} listings={listings} selectedSlug={selectedSlug} fitKey={fitKey} />
    </MapContainer>
  )
}
