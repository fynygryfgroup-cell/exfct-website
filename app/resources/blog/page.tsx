import type { Metadata } from 'next'
import BlogIndex from '@/components/resources/BlogIndex'

export const metadata: Metadata = {
  title: 'Blog — Resources — EXFCT',
  description: 'EXFCT commentary on AI regulation, enforcement timelines, and the engineering of structural compliance.',
}

export default function ResourcesBlogPage() {
  return <BlogIndex page={1} />
}
