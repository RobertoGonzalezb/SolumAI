import type { ReactNode } from 'react'

interface ButtonProps {
  href: string
  kind?: 'primary' | 'secondary'
  children: ReactNode
  external?: boolean
  className?: string
}

export default function Button({ href, kind = 'primary', children, external = false, className }: ButtonProps) {
  const classes = ['btn', `btn--${kind}`, className].filter(Boolean).join(' ')
  return (
    <a
      className={classes}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
