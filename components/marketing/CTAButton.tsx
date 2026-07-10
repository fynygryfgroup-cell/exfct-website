import React from "react"
import Link from "next/link"

interface CTAButtonProps {
  children: React.ReactNode
  href?: string
  variant?: "filled" | "outlined"
  onClick?: () => void
  className?: string
}

export default function CTAButton({
  children,
  href,
  onClick,
  className = "",
}: CTAButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center px-8 py-3 font-montserrat text-[13px] font-light tracking-[0.15em] uppercase transition-all duration-200 cursor-pointer"

  const variantStyles =
    "border border-prague-gold bg-transparent text-prague-gold hover:bg-prague-gold/10"

  const combinedStyles = `${baseStyles} ${variantStyles} ${className}`

  if (href) {
    const isInternal = href.startsWith("/")
    if (isInternal) {
      return (
        <Link href={href} className={combinedStyles}>
          {children}
        </Link>
      )
    }
    return (
      <a href={href} className={combinedStyles}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={combinedStyles}>
      {children}
    </button>
  )
}
