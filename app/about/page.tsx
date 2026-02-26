export const metadata = {
  title: 'About',
}

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold tracking-tight mb-8">About</h1>
      <div className="space-y-4 text-gray-600 leading-relaxed">
        <p>
          Hi! I&apos;m [Your Name]. I&apos;m a [your role] who loves [your interests].
        </p>
        <p>
          This is my personal blog where I share thoughts on [topics]. I hope
          you find something useful here.
        </p>
        <p>
          You can reach me at{' '}
          <a
            href="mailto:you@example.com"
            className="underline underline-offset-2 hover:no-underline"
          >
            you@example.com
          </a>
          .
        </p>
      </div>
    </div>
  )
}
