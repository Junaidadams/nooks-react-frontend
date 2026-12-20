import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '@/components/Button'
import { Input } from '@/components/Field'

type SearchFormProps = {
  initialValue?: string
  onSubmit?: (term: string) => void
  autoFocus?: boolean
}

export function SearchForm({ initialValue = '', onSubmit, autoFocus }: SearchFormProps) {
  const [value, setValue] = useState(initialValue)
  const navigate = useNavigate()

  return (
    <form
      role="search"
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        const term = value.trim()
        if (term.length < 2) return
        if (onSubmit) onSubmit(term)
        else navigate(`/search?q=${encodeURIComponent(term)}`)
      }}
    >
      <Input
        type="search"
        aria-label="Search by name or suburb"
        placeholder="Search by name or suburb"
        value={value}
        maxLength={100}
        autoFocus={autoFocus}
        onChange={(event) => setValue(event.target.value)}
      />
      <Button type="submit" disabled={value.trim().length < 2}>
        Search
      </Button>
    </form>
  )
}
