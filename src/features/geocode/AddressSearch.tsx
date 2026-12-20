import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { ApiError } from '@/api/errors'
import { Button } from '@/components/Button'
import { Field, Input } from '@/components/Field'
import { geocodeSearch } from './api'
import { shortLabel } from './label'
import type { GeocodeResult } from './types'

type AddressSearchProps = {
  onSelect: (result: GeocodeResult) => void
}

const minLength = 3

function errorMessage(error: unknown) {
  if (error instanceof ApiError && error.status === 429) {
    return 'Too many lookups. Please wait a moment and try again.'
  }
  return 'We could not look up that address right now.'
}

export function AddressSearch({ onSelect }: AddressSearchProps) {
  const [value, setValue] = useState('')
  const [submitted, setSubmitted] = useState('')
  const trimmed = value.trim()

  const query = useQuery({
    queryKey: ['geocode', 'search', submitted],
    queryFn: () => geocodeSearch(submitted),
    enabled: submitted.length >= minLength,
    retry: false,
  })

  return (
    <div className="flex flex-col gap-3">
      <form
        className="flex items-end gap-2"
        onSubmit={(event) => {
          event.preventDefault()
          if (trimmed.length >= minLength) setSubmitted(trimmed)
        }}
      >
        <div className="flex-1">
          <Field label="Address or area" hint={`At least ${minLength} characters`}>
            {(props) => (
              <Input
                {...props}
                value={value}
                maxLength={200}
                placeholder="e.g. Long Street, Cape Town"
                onChange={(event) => setValue(event.target.value)}
              />
            )}
          </Field>
        </div>
        <Button type="submit" loading={query.isFetching} disabled={trimmed.length < minLength} className="mb-6">
          Find
        </Button>
      </form>

      {query.isError && (
        <p role="alert" className="text-sm text-danger">
          {errorMessage(query.error)}
        </p>
      )}

      {query.isSuccess && query.data.length === 0 && (
        <p className="text-sm text-muted">No matches. Try a suburb or street name.</p>
      )}

      {query.isSuccess && query.data.length > 0 && (
        <ul className="divide-y divide-line border border-line bg-surface">
          {query.data.map((result) => (
            <li key={`${result.latitude},${result.longitude}`}>
              <button
                type="button"
                onClick={() => onSelect(result)}
                className="block w-full px-3 py-2 text-left text-sm hover:bg-tint"
              >
                <span className="font-semibold">{shortLabel(result)}</span>
                <span className="block truncate text-xs text-muted">{result.displayName}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
