import { Field } from '@/components/Field'
import { categoryLabels, listingCategories } from './categories'
import type { ListingCategory } from './categories'
import { radiusOptions } from './filterParams'
import type { DiscoverFilters } from './filterParams'

const selectClasses = 'block h-10 w-full rounded-md border border-line bg-surface px-3 text-sm'

type FiltersProps = {
  filters: DiscoverFilters
  onChange: (filters: DiscoverFilters) => void
}

export function Filters({ filters, onChange }: FiltersProps) {
  return (
    <form className="grid grid-cols-2 gap-3" onSubmit={(event) => event.preventDefault()}>
      <Field label="Category">
        {(props) => (
          <select
            {...props}
            className={selectClasses}
            value={filters.category ?? ''}
            onChange={(event) =>
              onChange({ ...filters, category: (event.target.value || null) as ListingCategory | null })
            }
          >
            <option value="">All</option>
            {listingCategories.map((category) => (
              <option key={category} value={category}>
                {categoryLabels[category]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Distance">
        {(props) => (
          <select
            {...props}
            className={selectClasses}
            value={filters.radiusKm}
            onChange={(event) => onChange({ ...filters, radiusKm: Number(event.target.value) })}
          >
            {radiusOptions.map((radius) => (
              <option key={radius} value={radius}>
                Within {radius} km
              </option>
            ))}
          </select>
        )}
      </Field>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="size-4 accent-delft-blue"
          checked={filters.openNow}
          onChange={(event) => onChange({ ...filters, openNow: event.target.checked })}
        />
        Open now
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="size-4 accent-delft-blue"
          checked={filters.includeNotCertified}
          onChange={(event) => onChange({ ...filters, includeNotCertified: event.target.checked })}
        />
        Include not certified
      </label>
    </form>
  )
}
