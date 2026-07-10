import React from "react"

interface BodyTextProps {
  children: React.ReactNode
  as?: "p" | "span" | "div"
  className?: string
}

export default function BodyText({
  children,
  as: Tag = "p",
  className = "",
}: BodyTextProps) {
  return (
    <Tag
      className={`font-montserrat leading-[1.7] text-prague-bone/80 ${className}`}
      style={{ fontWeight: 400 }}
    >
      {children}
    </Tag>
  )
}
