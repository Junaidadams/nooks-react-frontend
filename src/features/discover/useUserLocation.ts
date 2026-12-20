import { useQuery } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { geocodeReverse } from '@/features/geocode/api'
import { shortLabel } from '@/features/geocode/label'
import type { GeocodeResult } from '@/features/geocode/types'
import type { Coordinates } from './types'

export const capeTownCentre: Coordinates = { latitude: -33.9249, longitude: 18.4241 }

export type LocationSource = 'default' | 'device' | 'address' | 'pin'
export type LocationStatus = 'idle' | 'locating' | 'denied' | 'unsupported'

export function useDiscoverLocation() {
  const [origin, setOrigin] = useState<Coordinates>(capeTownCentre)
  const [source, setSource] = useState<LocationSource>('default')
  const [addressLabel, setAddressLabel] = useState<string | null>(null)
  const [status, setStatus] = useState<LocationStatus>('idle')

  const pinLookup = useQuery({
    queryKey: ['geocode', 'reverse', Number(origin.latitude.toFixed(5)), Number(origin.longitude.toFixed(5))],
    queryFn: () => geocodeReverse(origin.latitude, origin.longitude),
    enabled: source === 'pin',
    retry: false,
  })

  const locate = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setStatus('unsupported')
      return
    }
    setStatus('locating')
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setOrigin({ latitude: position.coords.latitude, longitude: position.coords.longitude })
        setSource('device')
        setStatus('idle')
      },
      () => {
        setOrigin(capeTownCentre)
        setSource('default')
        setStatus('denied')
      },
      { timeout: 10_000, maximumAge: 300_000 },
    )
  }, [])

  const selectAddress = useCallback((result: GeocodeResult) => {
    setOrigin({ latitude: result.latitude, longitude: result.longitude })
    setAddressLabel(shortLabel(result))
    setSource('address')
    setStatus('idle')
  }, [])

  const dropPin = useCallback((coordinates: Coordinates) => {
    setOrigin(coordinates)
    setSource('pin')
    setStatus('idle')
  }, [])

  const label = {
    default: 'central Cape Town',
    device: 'you',
    address: addressLabel ?? 'the chosen address',
    pin: pinLookup.data ? shortLabel(pinLookup.data) : 'the dropped pin',
  }[source]

  return { origin, source, label, status, locate, selectAddress, dropPin }
}
