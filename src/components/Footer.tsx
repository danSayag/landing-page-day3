import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-500 text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M21 8.5 12 4 3 8.5v7L12 20l9-4.5v-7Z" strokeLinejoin="round" />
              <path d="M3 8.5 12 13l9-4.5M12 13v7" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-sm font-bold text-gray-900">ParcelPilot</span>
        </div>
        <nav className="flex gap-6 text-sm text-gray-500">
          <Link to="/features" className="transition hover:text-blue-500">Features</Link>
          <Link to="/pricing" className="transition hover:text-blue-500">Pricing</Link>
          <Link to="/#testimonials" className="transition hover:text-blue-500">Testimonials</Link>
          <Link to="/contact" className="transition hover:text-blue-500">Contact</Link>
        </nav>
        <p className="text-xs text-gray-400">© {new Date().getFullYear()} ParcelPilot. All rights reserved.</p>
      </div>
    </footer>
  )
}
