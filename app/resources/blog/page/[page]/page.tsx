import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogIndex from '@/components/resources/BlogIndex'
import { getBlogPageCount } from '@/lib/content'

interface PageProps {
  params: Promise<{ page: string }>
}

export function generateStaticParams() {
  return Array.from({ length: getBlogPageCount() }, (_, index) => ({ page: String(index + 1) }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { page } = await params
  return {
    title: `Blog — Page ${page} — Resources — EXFCT`,
    description: 'EXFCT commentary on AI regulation, enforcement timelines, and the engineering of structural compliance.',
  }
}

export default async function BlogPaginatedPage({ params }: PageProps) {
  const { page } = await params
  const index = Number(page)
  if (!Number.isInteger(index) || index < 1 || index > getBlogPageCount()) notFound()
  return <BlogIndex page={index} />
}
