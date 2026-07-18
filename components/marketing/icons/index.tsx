import React from "react"

interface IconProps {
  className?: string
  size?: number
}

export function GavelIcon({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="8" y="38" width="32" height="4" fill="#1A1A1A" />
      <rect x="22" y="28" width="4" height="10" fill="#1A1A1A" />
      <rect x="10" y="10" width="18" height="6" rx="1" fill="#C9A227" transform="rotate(-45 10 10)" />
      <rect x="6" y="16" width="6" height="4" rx="1" fill="#C9A227" transform="rotate(-45 6 16)" />
    </svg>
  )
}

export function FortressIcon({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="36" width="40" height="4" fill="#1A1A1A" />
      <rect x="8" y="16" width="8" height="20" fill="#1A1A1A" />
      <rect x="20" y="12" width="8" height="24" fill="#C9A227" />
      <rect x="32" y="16" width="8" height="20" fill="#1A1A1A" />
      <rect x="6" y="12" width="12" height="4" fill="#1A1A1A" />
      <rect x="18" y="8" width="12" height="4" fill="#C9A227" />
      <rect x="30" y="12" width="12" height="4" fill="#1A1A1A" />
    </svg>
  )
}

export function HIPAABadgeIcon({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 4L6 12v12c0 11 8 18 18 20 10-2 18-9 18-20V12L24 4z"
        stroke="#C9A227"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M16 24l6 6 10-12"
        stroke="#C9A227"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

export function VaultIcon({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="10" width="36" height="28" rx="2" stroke="#1A1A1A" strokeWidth="2" fill="none" />
      <circle cx="24" cy="24" r="8" stroke="#C9A227" strokeWidth="2" fill="none" />
      <circle cx="24" cy="24" r="3" fill="#C9A227" />
      <rect x="6" y="38" width="4" height="4" fill="#1A1A1A" />
      <rect x="38" y="38" width="4" height="4" fill="#1A1A1A" />
    </svg>
  )
}

export function LegalGavelIcon({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="12" y="40" width="24" height="3" rx="1" fill="#1A1A1A" />
      <rect x="22" y="32" width="4" height="8" fill="#1A1A1A" />
      <rect x="14" y="14" width="14" height="5" rx="1" fill="#C9A227" transform="rotate(-30 14 14)" />
      <circle cx="10" cy="20" r="3" fill="#C9A227" />
      <circle cx="32" cy="10" r="3" fill="#C9A227" />
    </svg>
  )
}

export function CorporateBuildingIcon({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="14" y="12" width="20" height="30" fill="#1A1A1A" />
      <rect x="6" y="42" width="36" height="2" fill="#1A1A1A" />
      <rect x="18" y="16" width="4" height="4" fill="#050505" />
      <rect x="26" y="16" width="4" height="4" fill="#050505" />
      <rect x="18" y="24" width="4" height="4" fill="#050505" />
      <rect x="26" y="24" width="4" height="4" fill="#050505" />
      <rect x="18" y="32" width="4" height="4" fill="#050505" />
      <rect x="26" y="32" width="4" height="4" fill="#050505" />
      <polygon points="24,4 14,12 34,12" fill="#C9A227" />
    </svg>
  )
}

export function CheckmarkIcon({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="18" stroke="#1A1A1A" strokeWidth="2" fill="none" />
      <path
        d="M14 24l7 7 13-14"
        stroke="#C9A227"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

export function LockIcon({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="12" y="22" width="24" height="18" rx="2" stroke="#1A1A1A" strokeWidth="2" fill="none" />
      <path
        d="M16 22V16a8 8 0 0 1 16 0v6"
        stroke="#C9A227"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="24" cy="32" r="3" fill="#C9A227" />
    </svg>
  )
}

export function ClockIcon({ className = "", size = 48 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="18" stroke="#1A1A1A" strokeWidth="2" fill="none" />
      <path
        d="M24 14v10l7 5"
        stroke="#C9A227"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="24" cy="24" r="2" fill="#C9A227" />
    </svg>
  )
}
