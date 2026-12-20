import type { ComponentProps } from 'react'

function Icon(props: ComponentProps<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      aria-hidden="true"
      className="size-4"
      {...props}
    />
  )
}

export function HeartIcon(props: ComponentProps<'svg'>) {
  return (
    <Icon {...props}>
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
    </Icon>
  )
}

export function LocateIcon(props: ComponentProps<'svg'>) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </Icon>
  )
}
