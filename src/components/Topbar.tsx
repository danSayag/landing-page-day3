import { Link } from 'react-router-dom'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Testimonials', to: '/#testimonials' },
  { label: 'Contact', to: '/#cta' },
]

export default function Topbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500 text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M21 8.5 12 4 3 8.5v7L12 20l9-4.5v-7Z" strokeLinejoin="round" />
              <path d="M3 8.5 12 13l9-4.5M12 13v7" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-lg font-bold text-gray-900">ParcelPilot</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-sm font-medium text-gray-600 transition hover:text-blue-500"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/pricing"
          className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
        >
          Get Started
        </Link>
      </div>
    </header>
  )
}
