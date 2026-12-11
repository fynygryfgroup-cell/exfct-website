import React from "react"

interface DisplayTextProps {
  children: React.ReactNode
  as?: "h1" | "h2" | "h3" | "h4" | "span"
  className?: string
}

export default function DisplayText({
  children,
  as: Tag = "h2",
  className = "",
}: DisplayTextProps) {
  return (
    <Tag
      className={`font-montserrat font-light leading-[1.1] text-prague-bone ${className}`}
      style={{ fontWeight: 300, letterSpacing: '0.04em' }}
    >
      {children}
    </Tag>
  )
}
