const companies = [
  'SwiftShip',
  'MetroCourier',
  'BlueBox Logistics',
  'DashPost',
  'Cargoline',
  'UrbanDrop',
]

export default function Companies() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold tracking-widest text-gray-400 uppercase">
          Companies we work with
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {companies.map((name) => (
            <span key={name} className="text-xl font-bold text-gray-300 transition hover:text-gray-500">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
