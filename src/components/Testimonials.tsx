const testimonials = [
  {
    quote:
      'ParcelPilot cut our support calls by a third. Customers get notified automatically, so they stop calling to ask where their package is.',
    name: 'Maya Cohen',
    role: 'Operations Manager, MetroCourier',
  },
  {
    quote:
      'We manage 40 drivers across 3 hubs from one screen. Sorting and route assignment used to take hours — now it takes minutes.',
    name: 'Daniel Rossi',
    role: 'COO, BlueBox Logistics',
  },
  {
    quote:
      'The live delivery board is a game changer. We catch delays before customers even notice them.',
    name: 'Sarah Kim',
    role: 'Founder, UrbanDrop',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Trusted by delivery teams
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Here's what operations leaders say about running on ParcelPilot.
          </p>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8 text-blue-100">
                <path d="M11 6H6a3 3 0 0 0-3 3v5a3 3 0 0 0 3 3h3v1a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V6ZM21 6h-5a3 3 0 0 0-3 3v5a3 3 0 0 0 3 3h3v1a3 3 0 0 1-3 3v2a5 5 0 0 0 5-5V6Z" />
              </svg>
              <blockquote className="mt-4 flex-1 text-sm leading-6 text-gray-600">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-600">
                  {t.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
