import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

// ── Mail data ──────────────────────────────────────────────────────────────
const MAIL_POOL = [
  { sender: 'Sarah M.', initials: 'SM', subject: 'Invoice #4421', color: 'bg-purple-100 text-purple-700' },
  { sender: 'DHL Express', initials: 'DH', subject: 'Delivery notice', color: 'bg-blue-50 text-blue-600' },
  { sender: 'Tom Wren', initials: 'TW', subject: 'Return request', color: 'bg-rose-100 text-rose-700' },
  { sender: 'USPS', initials: 'UP', subject: 'Certified letter', color: 'bg-gray-100 text-gray-600' },
  { sender: 'City Hub', initials: 'CH', subject: 'New pickup slot', color: 'bg-green-100 text-green-700' },
  { sender: 'Anna K.', initials: 'AK', subject: 'Address update', color: 'bg-amber-100 text-amber-700' },
]

// ── Package data ───────────────────────────────────────────────────────────
const PKG_POOL = [
  { id: 'PKG-3821', from: 'New York, NY', to: 'Boston, MA', status: 'In transit' },
  { id: 'PKG-5504', from: 'Chicago, IL', to: 'Detroit, MI', status: 'Out for delivery' },
  { id: 'PKG-0193', from: 'Austin, TX', to: 'Dallas, TX', status: 'At hub' },
  { id: 'PKG-7741', from: 'Seattle, WA', to: 'Portland, OR', status: 'In transit' },
  { id: 'PKG-2290', from: 'Miami, FL', to: 'Orlando, FL', status: 'Out for delivery' },
]

const PKG_STATUS_COLOR: Record<string, string> = {
  'In transit': 'bg-blue-50 text-blue-600',
  'Out for delivery': 'bg-green-100 text-green-700',
  'At hub': 'bg-amber-100 text-amber-700',
}

// ── Freight data ───────────────────────────────────────────────────────────
const FREIGHT_POOL = [
  { driver: 'James R.', vehicle: 'Van · #V-14', pkgs: 12, avatar: 'JR' },
  { driver: 'Maria L.', vehicle: 'Truck · #T-07', pkgs: 28, avatar: 'ML' },
  { driver: 'David K.', vehicle: 'Van · #V-22', pkgs: 9, avatar: 'DK' },
  { driver: 'Priya S.', vehicle: 'Truck · #T-03', pkgs: 34, avatar: 'PS' },
]

const services = [
  'Package Tracking',
  'Mail Sorting',
  'Customer Notifications',
  'Staff Management',
  'Delivery Status',
]

function LiveDot() {
  return (
    <span className="flex items-center gap-1 text-[10px] font-medium text-green-600">
      <span className="relative flex h-1.5 w-1.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
      </span>
      Live
    </span>
  )
}

function ArrowDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6 text-blue-300">
      <path d="M12 4v14m0 0 5-5m-5 5-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BoxIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M21 8.5 12 4 3 8.5v7L12 20l9-4.5v-7Z" strokeLinejoin="round" /><path d="M3 8.5 12 13l9-4.5M12 13v7" strokeLinejoin="round" />
    </svg>
  )
}

function TruckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M1 8h13v8H1zM14 11h5l3 3v2h-8" strokeLinejoin="round" /><circle cx="6" cy="18" r="1.5" /><circle cx="18" cy="18" r="1.5" />
    </svg>
  )
}

// ── Funnel flight: which source card is sending an item into the dashboard ──
const FLY_ORDER = ['mail', 'pkg', 'freight'] as const
type FlySource = (typeof FLY_ORDER)[number]

const FLY_LABEL: Record<FlySource, string> = {
  mail: 'Mail',
  pkg: 'Package',
  freight: 'Freight',
}

// Fixed lists for the three cards — static so the page never changes size
const MAIL_ITEMS = MAIL_POOL.slice(0, 4)
const PKG_ITEMS = PKG_POOL.slice(0, 3)
const FREIGHT_ITEMS = FREIGHT_POOL.slice(0, 2)

export default function Hero() {
  // Funnel animation: a chip flies from a source card into the dashboard
  const [flight, setFlight] = useState(0)
  const [landed, setLanded] = useState(false)
  const [inTransit, setInTransit] = useState(1248)
  const flySource: FlySource = FLY_ORDER[flight % FLY_ORDER.length]

  useEffect(() => {
    const id = setInterval(() => setFlight((f) => f + 1), 2600)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    // matches the 1.1s funnel-drop animation in index.css
    const land = setTimeout(() => {
      setLanded(true)
      setInTransit((n) => n + 1)
    }, 1100)
    const settle = setTimeout(() => setLanded(false), 1700)
    return () => { clearTimeout(land); clearTimeout(settle) }
  }, [flight])

  return (
    <section className="bg-linear-to-b from-blue-50 via-white to-gray-50">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600">
            Built for delivery companies
          </span>
          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Every package. Every update.{' '}
            <span className="text-blue-500">One dashboard.</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            ParcelPilot helps delivery companies track packages, update customers, and
            manage day-to-day operations — all from one dashboard.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <Link
              to="/pricing"
              className="rounded-lg bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
            >
              Get Started
            </Link>
            <Link
              to="/features"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-blue-300 hover:text-blue-500"
            >
              See Features
            </Link>
          </div>
        </div>

        {/* Funnel visual */}
        <div className="mx-auto mt-16 max-w-4xl">
          {/* Incoming */}
          
          {/* ── Three incoming cards ── */}
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">

            {/* Mail card */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 text-blue-500">
                    <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Mail
                </span>
                <LiveDot />
              </div>
              <div className="p-3 flex flex-col gap-2">
                {MAIL_ITEMS.map((m, i) => (
                  <div key={m.subject} className={`flex items-center gap-2 rounded-lg px-2.5 py-2 ${i === 0 ? 'bg-blue-50' : 'bg-gray-50'}`}>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${m.color}`}>{m.initials}</span>
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-semibold text-gray-800">{m.subject}</p>
                      <p className="truncate text-[10px] text-gray-400">{m.sender}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Package card */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 text-blue-500">
                    <path d="M21 8.5 12 4 3 8.5v7L12 20l9-4.5v-7Z" strokeLinejoin="round" /><path d="M3 8.5 12 13l9-4.5M12 13v7" strokeLinejoin="round" />
                  </svg>
                  Packages
                </span>
                <LiveDot />
              </div>
              <div className="p-3 flex flex-col gap-2">
                {PKG_ITEMS.map((p, i) => (
                  <div key={p.id} className={`rounded-lg px-2.5 py-2 ${i === 0 ? 'bg-blue-50' : 'bg-gray-50'}`}>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-gray-800">{p.id}</span>
                      <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${PKG_STATUS_COLOR[p.status]}`}>{p.status}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1 text-[10px] text-gray-500">
                      <span className="truncate">{p.from}</span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3 w-3 shrink-0 text-blue-300">
                        <path d="M5 12h14m0 0-5-5m5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span className="truncate">{p.to}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Freight card */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <div className="flex items-center justify-between border-b border-gray-100 px-4 py-2.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-gray-700">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5 text-blue-500">
                    <path d="M1 8h13v8H1zM14 11h5l3 3v2h-8" strokeLinejoin="round" /><circle cx="6" cy="18" r="1.5" /><circle cx="18" cy="18" r="1.5" />
                  </svg>
                  Freight
                </span>
                <LiveDot />
              </div>
              <div className="p-3 flex flex-col gap-2">
                {FREIGHT_ITEMS.map((f, i) => (
                  <div key={f.driver} className={`rounded-lg px-2.5 py-2 ${i === 0 ? 'bg-blue-50' : 'bg-gray-50'}`}>
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-600">{f.avatar}</span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-gray-800">{f.driver}</p>
                        <p className="text-[10px] text-gray-400">{f.vehicle}</p>
                      </div>
                      <span className="ml-auto flex items-center gap-1 rounded-full bg-blue-500 px-2 py-0.5 text-[10px] font-bold text-white">
                        {f.pkgs} pkgs
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Funnel: items from the three cards fly into the dashboard */}
          <div className="relative mx-auto mt-3 hidden h-16 sm:block" aria-hidden="true">
            <span
              key={flight}
              className={`funnel-chip funnel-${flySource} flex items-center gap-1.5 rounded-full border border-blue-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-blue-600 shadow-sm`}
            >
              {flySource === 'mail' && <MailIcon className="h-3 w-3" />}
              {flySource === 'pkg' && <BoxIcon className="h-3 w-3" />}
              {flySource === 'freight' && <TruckIcon className="h-3 w-3" />}
              {FLY_LABEL[flySource]}
            </span>
          </div>
          <div className="mt-6 flex justify-center sm:hidden">
            <ArrowDown />
          </div>

          {/* Dashboard */}
          <div className="mt-1 flex justify-center">
            <div
              className={`w-full max-w-md rounded-2xl border bg-white p-6 transition-all duration-300 ${
                landed
                  ? 'border-blue-300 shadow-xl shadow-blue-100 scale-[1.02]'
                  : 'border-blue-100 shadow-lg shadow-blue-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                    <rect x="3" y="3" width="7" height="9" rx="1" />
                    <rect x="14" y="3" width="7" height="5" rx="1" />
                    <rect x="14" y="12" width="7" height="9" rx="1" />
                    <rect x="3" y="16" width="7" height="5" rx="1" />
                  </svg>
                </span>
                <div>
                  <p className="font-semibold text-gray-900">ParcelPilot Dashboard</p>
                  <p className="text-xs text-gray-500">All in one place — easy for your business to see</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between rounded-lg border border-dashed border-blue-200 bg-blue-50/60 px-3 py-2">
                <div className="flex items-center gap-1.5">
                  {FLY_ORDER.map((s) => (
                    <span
                      key={s}
                      className={`flex h-6 w-6 items-center justify-center rounded-full ring-1 transition-all duration-300 ${
                        landed && flySource === s
                          ? 'bg-blue-500 text-white ring-blue-500 scale-110'
                          : 'bg-white text-blue-500 ring-blue-100'
                      }`}
                    >
                      {s === 'mail' && <MailIcon className="h-3 w-3" />}
                      {s === 'pkg' && <BoxIcon className="h-3 w-3" />}
                      {s === 'freight' && <TruckIcon className="h-3 w-3" />}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] font-medium text-gray-500">Mail, packages &amp; freight — all synced here</span>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className={`rounded-lg p-3 text-center transition-colors duration-300 ${landed ? 'bg-blue-100' : 'bg-blue-50'}`}>
                  <p className="text-lg font-bold text-blue-600">{inTransit.toLocaleString('en-US')}</p>
                  <p className="text-[11px] text-gray-500">In transit</p>
                </div>
                <div className="rounded-lg bg-blue-50 p-3 text-center">
                  <p className="text-lg font-bold text-blue-600">98.6%</p>
                  <p className="text-[11px] text-gray-500">On time</p>
                </div>
                <div className="rounded-lg bg-blue-50 p-3 text-center">
                  <p className="text-lg font-bold text-blue-600">312</p>
                  <p className="text-[11px] text-gray-500">Delivered today</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <ArrowDown />
          </div>

          {/* Services */}
          <p className="mt-6 text-center text-xs font-semibold tracking-widest text-gray-400 uppercase">
            Your services
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            {services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
