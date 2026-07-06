import React from "react"

interface MetaTextProps {
  children: React.ReactNode
  as?: "span" | "p" | "div" | "time"
  className?: string
}

export default function MetaText({
  children,
  as: Tag = "span",
  className = "",
}: MetaTextProps) {
  return (
    <Tag
      className={`font-montserrat text-[11px] uppercase tracking-[0.12em] text-prague-bone/50 ${className}`}
    >
      {children}
    </Tag>
  )
}
