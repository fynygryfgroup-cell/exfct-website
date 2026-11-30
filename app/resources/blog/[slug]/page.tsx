import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PrevNext, Prose, ResourceHeader } from '@/components/resources/ResourceChrome'
import TableOfContents from '@/components/resources/TableOfContents'
import { formatDate, getBlogPost, getBlogPosts, readingMinutes } from '@/lib/content'

interface PageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  return {
    title: `${post.title} — Blog — EXFCT`,
    description: post.excerpt,
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const posts = getBlogPosts()
  const index = posts.findIndex((item) => item.slug === post.slug)
  const newer = posts[index - 1]
  const older = posts[index + 1]

  return (
    <main className="min-h-full bg-[#050505] font-['Montserrat',sans-serif] text-white">
      <ResourceHeader
        trail={[
          { label: 'Resources', href: '/resources' },
          { label: 'Blog', href: '/resources/blog' },
          { label: post.title },
        ]}
        kicker={post.category}
        title={post.title}
        meta={[formatDate(post.date), `${readingMinutes(post.words)} MIN READ`]}
      />

      <div className="px-8 pb-24 lg:px-20">
        <div className="grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[minmax(0,3fr)_240px]">
          <article>
            <Prose html={post.html} />
            <PrevNext
              previous={older && { href: `/resources/blog/${older.slug}`, label: older.title }}
              next={newer && { href: `/resources/blog/${newer.slug}`, label: newer.title }}
            />
          </article>
          <aside className="order-first lg:order-last">
            <TableOfContents entries={post.toc} />
          </aside>
        </div>
      </div>
    </main>
  )
}
