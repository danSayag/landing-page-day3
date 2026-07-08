import { Link } from 'react-router-dom'

export default function CTA() {
  return (
    <section id="cta" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-linear-to-r from-blue-600 to-blue-400 px-6 py-16 text-center shadow-xl sm:px-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to run deliveries without the mess?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-blue-50">
            Join 250+ delivery companies managing packages, customers, and staff from
            one dashboard. Free for 14 days.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/pricing"
              className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50"
            >
              Get Started Free
            </Link>
            <Link
              to="/pricing"
              className="rounded-lg border border-blue-200 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
