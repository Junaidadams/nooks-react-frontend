import { useState } from 'react'
import { Button } from '@/components/Button'

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)

  const handleClick = async () => {
    const url = window.location.href

    if (navigator.share) {
      await navigator.share({ title, url }).catch(() => undefined)
      return
    }

    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Button variant="secondary" onClick={handleClick}>
      {copied ? 'Link copied' : 'Share'}
    </Button>
  )
}
