export default function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-16">
      <div className="max-w-2xl mx-auto px-4 py-6 text-sm text-gray-400 text-center">
        © {new Date().getFullYear()} My Blog. All rights reserved.
      </div>
    </footer>
  )
}
