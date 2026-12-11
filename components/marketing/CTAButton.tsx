import React from "react"
import Link from "next/link"

interface CTAButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  className?: string
}

export default function CTAButton({
  children,
  href,
  onClick,
  className = "",
}: CTAButtonProps) {
  const combinedStyles = `prague-btn ${className}`

  if (href) {
    const isInternal = href.startsWith("/")
    if (isInternal) {
      return (
        <Link href={href} className={combinedStyles}>
          <span className="a-btn-line" />{children}
        </Link>
      )
    }
    return (
      <a href={href} className={combinedStyles}>
        <span className="a-btn-line" />{children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      <span className="a-btn-line" />{children}
    </button>
  )
}
