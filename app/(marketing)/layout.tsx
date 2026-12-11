// All marketing routes inherit the single global template (GlobalFrame) from
// the root layout. This route group intentionally adds NO chrome of its own —
// one template, one background, one font, one set of frame dimensions.
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
