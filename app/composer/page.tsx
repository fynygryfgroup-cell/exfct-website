import { notFound } from "next/navigation"
import { ComposerClient } from "@/components/composer/ComposerClient"

// The Composer is an internal authoring tool. It is not part of the public
// marketing surface and is excluded from the sitemap. Access is gated behind
// an explicit server-side flag so it is not exposed in production by default.
export const metadata = {
  robots: { index: false, follow: false },
}

export default function ComposerPage() {
  if (process.env.ENABLE_COMPOSER !== "true") {
    notFound()
  }
  return <ComposerClient />
}
