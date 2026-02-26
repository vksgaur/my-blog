import PostCard from '@/components/PostCard'
import { client, allPostsQuery } from '@/lib/sanity'

export const metadata = {
  title: 'Blog',
}

export default async function BlogPage() {
  const posts = await client.fetch(allPostsQuery).catch(() => [])

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight mb-12">Blog</h1>
      {posts.length === 0 ? (
        <p className="text-gray-400">No posts yet. Check back soon.</p>
      ) : (
        posts.map((post: Parameters<typeof PostCard>[0]['post']) => (
          <PostCard key={post._id} post={post} />
        ))
      )}
    </div>
  )
}
