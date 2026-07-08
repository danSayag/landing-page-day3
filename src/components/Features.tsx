import { Link } from 'react-router-dom'

const panelClasses =
  'overflow-hidden rounded-2xl border border-blue-50 bg-linear-to-br from-blue-50 to-slate-100'

export const features = [
  {
    title: 'Package Tracking',
    slug: 'package-tracking',
    nav: 'Tracking',
    description:
      'Real-time status for every parcel, from pickup to doorstep. Follow each package on a live map, share tracking links with customers, and get alerted the moment something goes off route.',
    size: 'large',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-7 w-7">
        <circle cx="12" cy="10" r="3" />
        <path d="M12 21c4-4 7-7.5 7-11a7 7 0 1 0-14 0c0 3.5 3 7 7 11Z" strokeLinejoin="round" />
      </svg>
    ),
    visual: (
      <div className={`relative my-6 min-h-44 flex-1 ${panelClasses}`}>
        <svg
          viewBox="0 0 400 240"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* city blocks & park */}
          <rect x="185" y="125" width="60" height="42" rx="8" fill="#d1fae5" />
          <rect x="80" y="52" width="66" height="44" rx="8" fill="#e2e8f0" opacity="0.6" />
          <rect x="280" y="125" width="50" height="42" rx="8" fill="#e2e8f0" opacity="0.6" />
          {/* streets */}
          <g stroke="#ffffff" strokeWidth="10" strokeLinecap="round">
            <path d="M-10 40 H410" />
            <path d="M-10 112 H410" />
            <path d="M-10 184 H410" />
            <path d="M70 -10 V250" />
            <path d="M165 -10 V250" />
            <path d="M262 -10 V250" />
            <path d="M348 -10 V250" />
          </g>
          {/* route (kept inside the center band so edge-cropping never cuts it) */}
          <path
            id="trackingRoute"
            d="M85 165 H165 V112 H262 V72 H300"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="2 9"
          />
          {/* origin */}
          <circle cx="85" cy="165" r="6" fill="#ffffff" stroke="#3b82f6" strokeWidth="3" />
          {/* destination pin */}
          <path
            d="M300 42c-7 0-12 5-12 11.5C288 62 300 72 300 72s12-10 12-18.5C312 47 307 42 300 42Z"
            fill="#3b82f6"
          />
          <circle cx="300" cy="54" r="4" fill="#ffffff" />
          {/* moving package dot */}
          <g>
            <circle r="10" fill="#60a5fa" opacity="0.35">
              <animate attributeName="r" values="6;15;6" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle r="5.5" fill="#3b82f6" stroke="#ffffff" strokeWidth="2.5" />
            <animateMotion dur="8s" repeatCount="indefinite">
              <mpath href="#trackingRoute" />
            </animateMotion>
          </g>
        </svg>
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-700 shadow-sm backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          In transit · ETA 14 min
        </span>
      </div>
    ),
  },
  {
    title: 'Mail Sorting',
    slug: 'mail-sorting',
    nav: 'Mail',
    description: 'Auto-route mail and packages to the right hub and driver.',
    size: 'small',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
        <path d="M4 7h16M4 12h10M4 17h6" strokeLinecap="round" />
        <path d="m17 14 3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    visual: (
      <div className="relative mt-auto pt-5">
        <div className={`relative h-28 ${panelClasses}`}>
          <svg
            viewBox="0 0 220 110"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* lane guides */}
            <g fill="none" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 7">
              <path id="sortLaneTop" d="M14 55 H58 C82 55 84 22 108 22 H188" />
              <path id="sortLaneMid" d="M14 55 H188" />
              <path id="sortLaneBot" d="M14 55 H58 C82 55 84 88 108 88 H188" />
            </g>
            {/* destination bins */}
            <g fill="#dbeafe" stroke="#bfdbfe" strokeWidth="1.5">
              <rect x="184" y="12" width="26" height="20" rx="5" />
              <rect x="184" y="45" width="26" height="20" rx="5" />
              <rect x="184" y="78" width="26" height="20" rx="5" />
            </g>
            {/* packages */}
            {(['sortLaneTop', 'sortLaneMid', 'sortLaneBot'] as const).map((lane, i) => (
              <g key={lane}>
                <rect x="-6" y="-6" width="12" height="12" rx="2.5" fill="#3b82f6" />
                <path d="M0 -6 V6" stroke="#ffffff" strokeWidth="2" />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.1;0.9;1"
                  dur="4.8s"
                  begin={`${-i * 1.6}s`}
                  repeatCount="indefinite"
                />
                <animateMotion dur="4.8s" begin={`${-i * 1.6}s`} repeatCount="indefinite">
                  <mpath href={`#${lane}`} />
                </animateMotion>
              </g>
            ))}
          </svg>
        </div>
      </div>
    ),
  },
  {
    title: 'Customer Notifications',
    slug: 'customer-notifications',
    nav: 'Notifications',
    description: 'Automatic SMS and email updates at every delivery step.',
    size: 'small',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
        <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" strokeLinejoin="round" />
        <path d="M10 21a2 2 0 0 0 4 0" strokeLinecap="round" />
      </svg>
    ),
    visual: (
      <div className="relative mt-auto pt-5">
        <div className={`relative h-28 ${panelClasses}`}>
          <svg
            viewBox="0 0 220 110"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* incoming status messages */}
            <g>
              <rect x="14" y="10" width="118" height="24" rx="12" fill="#ffffff" stroke="#e2e8f0" />
              <rect x="26" y="17" width="52" height="4" rx="2" fill="#cbd5e1" />
              <rect x="26" y="25" width="80" height="4" rx="2" fill="#e2e8f0" />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.92;1" dur="6s" repeatCount="indefinite" />
            </g>
            <g>
              <rect x="14" y="42" width="134" height="24" rx="12" fill="#ffffff" stroke="#e2e8f0" />
              <rect x="26" y="49" width="64" height="4" rx="2" fill="#cbd5e1" />
              <rect x="26" y="57" width="92" height="4" rx="2" fill="#e2e8f0" />
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.25;0.33;0.92;1" dur="6s" repeatCount="indefinite" />
            </g>
            {/* customer reply */}
            <g>
              <rect x="116" y="74" width="90" height="24" rx="12" fill="#3b82f6" />
              <rect x="128" y="81" width="52" height="4" rx="2" fill="#bfdbfe" />
              <rect x="128" y="89" width="34" height="4" rx="2" fill="#bfdbfe" />
              <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.5;0.58;0.92;1" dur="6s" repeatCount="indefinite" />
            </g>
          </svg>
        </div>
      </div>
    ),
  },
  {
    title: 'Staff Management',
    slug: 'staff-management',
    nav: 'Staff',
    description: 'Assign routes, track drivers, and manage shifts in one place.',
    size: 'small',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3 2.5-5 6-5s6 2 6 5" strokeLinecap="round" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 15.5c2.8.2 5 2 5 4.5" strokeLinecap="round" />
      </svg>
    ),
    visual: (
      <div className="relative mt-auto pt-5">
        <div className={`relative h-28 ${panelClasses}`}>
          <svg
            viewBox="0 0 220 110"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            {[
              { cy: 20, start: 0.05 },
              { cy: 55, start: 0.35 },
              { cy: 90, start: 0.65 },
            ].map(({ cy, start }) => (
              <g key={cy}>
                {/* avatar */}
                <circle cx="20" cy={cy} r="10" fill="#dbeafe" />
                <circle cx="20" cy={cy - 3} r="3.5" fill="#60a5fa" />
                <rect x="14.5" y={cy + 1} width="11" height="6" rx="3" fill="#60a5fa" />
                {/* name bars */}
                <rect x="38" y={cy - 8} width="52" height="6" rx="3" fill="#e2e8f0" />
                <rect x="38" y={cy + 2} width="32" height="6" rx="3" fill="#eef2f7" />
                {/* route assignment progress */}
                <rect x="104" y={cy - 5} width="76" height="10" rx="5" fill="#ffffff" stroke="#e2e8f0" />
                <rect x="107" y={cy - 2.5} height="5" rx="2.5" fill="#60a5fa">
                  <animate
                    attributeName="width"
                    values="0;0;70;70"
                    keyTimes={`0;${start};${start + 0.15};1`}
                    dur="6.5s"
                    repeatCount="indefinite"
                  />
                </rect>
                {/* assigned check */}
                <g>
                  <circle cx="196" cy={cy} r="7.5" fill="#22c55e" />
                  <path
                    d={`M192.5 ${cy} l2.5 2.5 l5 -5`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0;1;1"
                    keyTimes={`0;${start + 0.15};${start + 0.21};1`}
                    dur="6.5s"
                    repeatCount="indefinite"
                  />
                </g>
              </g>
            ))}
          </svg>
        </div>
      </div>
    ),
  },
  {
    title: 'Delivery Status',
    slug: 'delivery-status',
    nav: 'Deliveries',
    description: 'Live board showing delays, exceptions, and proof of delivery.',
    size: 'small',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
        <path d="M22 11.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8.5" strokeLinecap="round" />
        <path d="m15 18 2.5 2.5L22 16" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 9h8M6 13h5" strokeLinecap="round" />
      </svg>
    ),
    visual: (
      <div className="relative mt-auto pt-5">
        <div className={`relative h-28 ${panelClasses}`}>
          <svg
            viewBox="0 0 220 110"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            aria-hidden="true"
          >
            {/* track */}
            <path d="M30 45 H190" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
            <path
              d="M30 45 H190"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="4"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
            >
              <animate
                attributeName="stroke-dashoffset"
                values="100;100;0;0"
                keyTimes="0;0.08;0.75;1"
                dur="6s"
                repeatCount="indefinite"
              />
            </path>
            {/* step nodes */}
            {[
              { cx: 30, label: 'Picked up', at: 0.08 },
              { cx: 110, label: 'In transit', at: 0.41 },
              { cx: 190, label: 'Delivered', at: 0.72 },
            ].map(({ cx, label, at }) => (
              <g key={label}>
                <circle cx={cx} cy="45" r="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="3" />
                <g>
                  <circle cx={cx} cy="45" r="8" fill="#3b82f6" />
                  <path
                    d={`M${cx - 3.5} 45 l2.5 2.5 l5 -5`}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0;1;1"
                    keyTimes={`0;${at};${at + 0.06};1`}
                    dur="6s"
                    repeatCount="indefinite"
                  />
                </g>
                <text x={cx} y="70" textAnchor="middle" fontSize="9" fill="#64748b">
                  {label}
                </text>
              </g>
            ))}
            {/* moving dot */}
            <g>
              <circle r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
              <animateMotion
                path="M30 45 H190"
                calcMode="linear"
                keyPoints="0;0;1;1"
                keyTimes="0;0.08;0.75;1"
                dur="6s"
                repeatCount="indefinite"
              />
            </g>
          </svg>
        </div>
      </div>
    ),
  },
  {
    title: 'Reports & Analytics',
    slug: 'reports-analytics',
    nav: 'Reports',
    description:
      'Track volume, delivery times, and team performance at a glance — with weekly digests delivered straight to your inbox.',
    size: 'wide',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
        <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" strokeLinecap="round" />
      </svg>
    ),
    visual: (
      <div className={`relative mt-6 h-28 w-full lg:mt-0 lg:ml-auto lg:w-72 lg:shrink-0 ${panelClasses}`}>
        <svg
          viewBox="0 0 280 110"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
          aria-hidden="true"
        >
          {/* gridlines */}
          <g stroke="#e2e8f0" strokeWidth="1">
            <path d="M14 20 H266" />
            <path d="M14 45 H266" />
            <path d="M14 70 H266" />
            <path d="M14 95 H266" />
          </g>
          {/* bars */}
          {[
            { x: 20, h: 28, start: 0.05 },
            { x: 60, h: 45, start: 0.1 },
            { x: 100, h: 38, start: 0.15 },
            { x: 140, h: 60, start: 0.2 },
            { x: 180, h: 50, start: 0.25 },
            { x: 220, h: 72, start: 0.3, highlight: true },
          ].map(({ x, h, start, highlight }) => (
            <rect key={x} x={x} width="26" rx="4" fill={highlight ? '#3b82f6' : '#bfdbfe'}>
              <animate
                attributeName="height"
                values={`0;0;${h};${h}`}
                keyTimes={`0;${start};${start + 0.12};1`}
                dur="6s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="y"
                values={`95;95;${95 - h};${95 - h}`}
                keyTimes={`0;${start};${start + 0.12};1`}
                dur="6s"
                repeatCount="indefinite"
              />
            </rect>
          ))}
        </svg>
        <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-green-600 shadow-sm backdrop-blur">
          +24% this week
        </span>
      </div>
    ),
  },
]

const sizeClasses: Record<string, string> = {
  large: 'sm:col-span-2 lg:row-span-2',
  small: '',
  wide: 'sm:col-span-2 lg:col-span-4',
}

export default function Features() {
  return (
    <section id="features" className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything your operation needs
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Click any feature to see how it looks on your dashboard.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Link
              key={feature.title}
              to={`/features#${feature.slug}`}
              className={`relative overflow-hidden rounded-3xl border border-gray-200 bg-white p-6 shadow-sm ${sizeClasses[feature.size]} ${
                feature.size === 'wide' ? 'lg:flex lg:items-center lg:gap-8 lg:p-8' : ''
              } ${feature.size === 'large' ? 'flex flex-col justify-between p-8' : ''} ${
                feature.size === 'small' ? 'flex flex-col' : ''
              }`}
            >
              <span
                className={`relative inline-flex shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-500 ${
                  feature.size === 'large' ? 'h-14 w-14' : 'h-12 w-12'
                }`}
              >
                {feature.icon}
              </span>
              {feature.size === 'large' && feature.visual}
              <div className="relative">
                <h3
                  className={`font-semibold text-gray-900 ${
                    feature.size === 'large' ? 'mt-6 text-2xl' : 'mt-4 text-lg'
                  } ${feature.size === 'wide' ? 'lg:mt-0' : ''}`}
                >
                  {feature.title}
                </h3>
                <p
                  className={`mt-3 leading-6 text-gray-600 ${
                    feature.size === 'large' ? 'text-base' : 'text-sm'
                  }`}
                >
                  {feature.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-500">
                  See it on the dashboard
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                    <path d="M5 12h14m0 0-5-5m5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
              {feature.size !== 'large' && feature.visual}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
