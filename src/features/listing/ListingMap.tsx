import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { MapContainer, Marker, TileLayer } from 'react-leaflet'

type ListingMapProps = {
  latitude: number
  longitude: number
  name: string
}

const pin = L.divIcon({
  className: '',
  html: '<span class="map-pin map-pin-selected"></span>',
  iconSize: [26, 26],
  iconAnchor: [13, 13],
})

export default function ListingMap({ latitude, longitude, name }: ListingMapProps) {
  return (
    <MapContainer center={[latitude, longitude]} zoom={16} scrollWheelZoom={false} className="size-full">
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        maxZoom={19}
      />
      <Marker position={[latitude, longitude]} icon={pin} title={name} />
    </MapContainer>
  )
}
