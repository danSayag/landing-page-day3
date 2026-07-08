import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

// Renders a string where **text** segments appear bold
function Rich({ text, invert = false }: { text: string; invert?: boolean }) {
  return (
    <>
      {text.split('**').map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className={`font-bold ${invert ? 'text-white' : 'text-gray-900'}`}>
            {part}
          </strong>
        ) : (
          part
        )
      )}
    </>
  )
}

const plans = [
  {
    name: 'Starter',
    price: '$49',
    period: '/month',
    description: 'For small courier teams getting organized.',
    features: [
      '**Up to 2,000 packages** per month',
      '**Real-time package tracking** & delivery status',
      'Email notifications to customers',
      '**3 staff accounts**',
      'Email support (24h response)',
    ],
    highlighted: false,
    cta: 'Start Free Trial',
  },
  {
    name: 'Growth',
    price: '$149',
    period: '/month',
    description: 'For growing delivery companies with multiple routes.',
    features: [
      '**Up to 20,000 packages** per month',
      '**Everything in Starter**',
      '**SMS + email notifications**',
      '**Mail sorting automation**',
      'Staff management & **shift planning**',
      '**Reports & analytics** dashboard',
      '**Priority support**',
    ],
    highlighted: true,
    cta: 'Start Free Trial',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For national networks and high-volume operations.',
    features: [
      '**Unlimited packages**',
      '**Everything in Growth**',
      '**API access** & custom integrations',
      '**Dedicated account manager**',
      '**99.9% uptime SLA** & 24/7 support',
      'Custom onboarding & training',
    ],
    highlighted: false,
    cta: 'Contact Sales',
  },
]

type CellValue = string | boolean

const comparison: { feature: string; values: [CellValue, CellValue, CellValue]; important?: boolean }[] = [
  { feature: 'Monthly packages', values: ['2,000', '20,000', 'Unlimited'], important: true },
  { feature: 'Staff accounts', values: ['3', '15', 'Unlimited'], important: true },
  { feature: 'Package tracking', values: [true, true, true] },
  { feature: 'Delivery status board', values: [true, true, true] },
  { feature: 'Email notifications', values: [true, true, true] },
  { feature: 'SMS notifications', values: [false, true, true] },
  { feature: 'Mail sorting automation', values: [false, true, true], important: true },
  { feature: 'Staff management & shift planning', values: [false, true, true] },
  { feature: 'Reports & analytics', values: [false, true, true], important: true },
  { feature: 'API access & integrations', values: [false, false, true] },
  { feature: 'Dedicated account manager', values: [false, false, true] },
  { feature: 'Support', values: ['Email', 'Priority', '24/7 + SLA'], important: true },
]

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
      <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Cell({ value, important }: { value: CellValue; important?: boolean }) {
  if (value === true) return <CheckIcon className="mx-auto h-4 w-4 text-blue-500" />
  if (value === false) return <span className="text-gray-300">—</span>
  return <span className={important ? 'font-bold text-gray-900' : 'text-gray-600'}>{value}</span>
}

export default function Pricing() {
  return (
    <>
      {/* Plans */}
      <Reveal>
        <section className="bg-linear-to-b from-blue-50 via-white to-white">
          <div className="mx-auto max-w-7xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600">
                Pricing
              </span>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                Simple pricing that scales with you
              </h1>
              <p className="mt-4 text-lg text-gray-600">
                Start free for <strong className="font-bold text-gray-900">14 days</strong>. No credit
                card required. Cancel anytime.
              </p>
            </div>
            <div className="mt-14 grid gap-8 lg:grid-cols-3">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl border p-8 ${
                    plan.highlighted
                      ? 'border-blue-500 bg-blue-500 text-white shadow-xl shadow-blue-100'
                      : 'border-gray-200 bg-white shadow-sm'
                  }`}
                >
                  {plan.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                      Most popular
                    </span>
                  )}
                  <h2 className={`text-lg font-semibold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                    {plan.name}
                  </h2>
                  <p className={`mt-1 text-sm ${plan.highlighted ? 'text-blue-50' : 'text-gray-500'}`}>
                    {plan.description}
                  </p>
                  <p className="mt-6">
                    <span className={`text-4xl font-extrabold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                      {plan.price}
                    </span>
                    <span className={`text-sm ${plan.highlighted ? 'text-blue-50' : 'text-gray-500'}`}>
                      {plan.period}
                    </span>
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <CheckIcon
                          className={`mt-0.5 h-4 w-4 shrink-0 ${plan.highlighted ? 'text-blue-100' : 'text-blue-500'}`}
                        />
                        <span className={plan.highlighted ? 'text-blue-50' : 'text-gray-600'}>
                          <Rich text={feature} invert={plan.highlighted} />
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/#cta"
                    className={`mt-8 rounded-lg px-4 py-3 text-center text-sm font-semibold transition ${
                      plan.highlighted
                        ? 'bg-white text-blue-600 hover:bg-blue-50'
                        : 'bg-blue-500 text-white hover:bg-blue-600'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Comparison table */}
      <Reveal>
        <section className="bg-white">
          <div className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
            <h2 className="text-center text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Compare what you get with every plan
            </h2>
            <div className="mt-10 overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50">
                    <th className="px-5 py-4 text-left font-semibold text-gray-500">Feature</th>
                    <th className="px-5 py-4 text-center font-bold text-gray-900">Starter</th>
                    <th className="bg-blue-50 px-5 py-4 text-center font-bold text-blue-600">Growth</th>
                    <th className="px-5 py-4 text-center font-bold text-gray-900">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.feature} className="border-b border-gray-100 last:border-0">
                      <td className={`px-5 py-3.5 ${row.important ? 'font-bold text-gray-900' : 'text-gray-600'}`}>
                        {row.feature}
                      </td>
                      {row.values.map((value, i) => (
                        <td key={i} className={`px-5 py-3.5 text-center ${i === 1 ? 'bg-blue-50/60' : ''}`}>
                          <Cell value={value} important={row.important} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Bottom CTA */}
      <Reveal>
        <section className="bg-gray-50">
          <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              Not sure which plan fits your operation?
            </h2>
            <p className="mt-3 text-gray-600">
              Tell us your volume and routes — we'll recommend the right setup in{' '}
              <strong className="font-bold text-gray-900">one short call</strong>.
            </p>
            <Link
              to="/#cta"
              className="mt-6 inline-block rounded-lg bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
            >
              Talk to Sales
            </Link>
          </div>
        </section>
      </Reveal>
    </>
  )
}
