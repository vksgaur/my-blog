import { notFound } from 'next/navigation'
import Link from 'next/link'
import { client, postBySlugQuery, allPostSlugsQuery } from '@/lib/sanity'
import CustomPortableText from '@/components/CustomPortableText'

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch(allPostSlugsQuery)
    return slugs.map((s: { slug: string }) => ({ slug: s.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await client.fetch(postBySlugQuery, { slug })
  if (!post) return {}
  return { title: post.title, description: post.excerpt }
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await client.fetch(postBySlugQuery, { slug })
  if (!post) notFound()

  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <Link
        href="/blog"
        className="text-sm text-gray-400 hover:text-gray-600 transition-colors mb-8 inline-block"
      >
        ← All posts
      </Link>

      <article>
        <header className="mb-10">
          {date && <time className="text-sm text-gray-400">{date}</time>}
          <h1 className="text-3xl font-bold tracking-tight mt-2 mb-3">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="text-lg text-gray-500 leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </header>

        {post.body && <CustomPortableText value={post.body} />}
      </article>
    </div>
  )
}
