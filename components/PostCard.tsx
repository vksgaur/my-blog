import Link from 'next/link'

interface Post {
  _id: string
  title: string
  slug: { current: string }
  excerpt?: string
  publishedAt?: string
}

export default function PostCard({ post }: { post: Post }) {
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null

  return (
    <article className="border-b border-gray-100 py-8 last:border-0">
      {date && (
        <time className="text-sm text-gray-400">{date}</time>
      )}
      <h2 className="mt-1 text-xl font-semibold tracking-tight">
        <Link
          href={`/blog/${post.slug.current}`}
          className="hover:text-gray-500 transition-colors"
        >
          {post.title}
        </Link>
      </h2>
      {post.excerpt && (
        <p className="mt-2 text-gray-500 leading-relaxed line-clamp-2">{post.excerpt}</p>
      )}
      <Link
        href={`/blog/${post.slug.current}`}
        className="inline-block mt-3 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
      >
        Read more →
      </Link>
    </article>
  )
}
