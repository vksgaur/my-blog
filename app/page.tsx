import Link from 'next/link'
import PostCard from '@/components/PostCard'
import { client, latestPostsQuery } from '@/lib/sanity'

export default async function Home() {
  const posts = await client.fetch(latestPostsQuery).catch(() => [])

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <section className="mb-16">
        <h1 className="text-4xl font-bold tracking-tight mb-4">
          Hi, I&apos;m [Your Name]
        </h1>
        <p className="text-lg text-gray-500 leading-relaxed">
          I write about things I find interesting — technology, ideas, and life.
        </p>
        <Link
          href="/about"
          className="inline-block mt-4 text-sm font-medium hover:text-gray-500 transition-colors"
        >
          More about me →
        </Link>
      </section>

      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
          Recent Posts
        </h2>
        {posts.length === 0 ? (
          <p className="text-gray-400">No posts yet. Check back soon.</p>
        ) : (
          posts.map((post: Parameters<typeof PostCard>[0]['post']) => (
            <PostCard key={post._id} post={post} />
          ))
        )}
        {posts.length > 0 && (
          <Link
            href="/blog"
            className="inline-block mt-6 text-sm font-medium hover:text-gray-500 transition-colors"
          >
            All posts →
          </Link>
        )}
      </section>
    </div>
  )
}
