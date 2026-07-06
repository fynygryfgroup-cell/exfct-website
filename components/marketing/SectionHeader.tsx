import React from "react"

interface SectionHeaderProps {
  headline: string
  subhead?: string
  accentRule?: boolean
  className?: string
}

export default function SectionHeader({
  headline,
  subhead,
  accentRule = false,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <h2 className="font-montserrat text-[36px] md:text-[48px] font-normal uppercase tracking-[0.1em] leading-[1.1] text-prague-bone">
        {headline}
      </h2>
      {accentRule && (
        <div className="mt-4 w-[64px] h-[2px] bg-prague-gold" />
      )}
      {subhead && (
        <p className="mt-4 font-montserrat text-[16px] md:text-[18px] font-light leading-[1.6] text-prague-bone/70">
          {subhead}
        </p>
      )}
    </div>
  )
}
