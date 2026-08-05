import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'

const channels = [
  {
    title: 'Sales',
    text: 'Talk to us about pricing, plans, or a custom rollout for your fleet.',
    detail: 'sales@parcelpilot.com',
    icon: (
      <path d="M3 8.5 12 13l9-4.5M21 8.5 12 4 3 8.5v7L12 20l9-4.5v-7Z" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Support',
    text: 'Already a customer? Get help from our team, usually within a few hours.',
    detail: 'support@parcelpilot.com',
    icon: (
      <>
        <path d="M12 18h.01" strokeLinecap="round" />
        <path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="9" />
      </>
    ),
  },
  {
    title: 'Phone',
    text: 'Prefer to talk it through? We\'re available weekdays, 9am–6pm ET.',
    detail: '+1 (555) 010-2938',
    icon: (
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z"
        strokeLinejoin="round"
      />
    ),
  },
]

const faqs = [
  {
    q: 'How fast will I hear back?',
    a: 'Most messages get a reply within one business day. Existing customers on Growth or Enterprise get priority response times.',
  },
  {
    q: 'Can I get a demo before signing up?',
    a: 'Yes — pick "Book a demo" below and we\'ll set up a 20-minute walkthrough tailored to your delivery volume.',
  },
  {
    q: 'Do you support teams outside the US?',
    a: 'ParcelPilot works anywhere, and our Enterprise plan includes onboarding help for multi-country operations.',
  },
]

type Status = 'idle' | 'sent'

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sent')
  }

  return (
    <>
      {/* Header */}
      <Reveal>
        <section className="bg-linear-to-b from-blue-50 via-white to-white">
          <div className="mx-auto max-w-3xl px-4 pt-20 pb-8 text-center sm:px-6 lg:px-8">
            <span className="inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600">
              Contact
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
              Let's talk about your deliveries
            </h1>
            <p className="mt-4 text-lg text-gray-600">
              Questions about pricing, a demo, or you're already a customer — send us a note and
              a real person will get back to you.
            </p>
          </div>
        </section>
      </Reveal>

      {/* Channels */}
      <Reveal>
        <section className="bg-white">
          <div className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-3">
              {channels.map((channel) => (
                <div
                  key={channel.title}
                  className="rounded-2xl border border-gray-200 p-6 text-center shadow-sm"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500 text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                      {channel.icon}
                    </svg>
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-gray-900">{channel.title}</h3>
                  <p className="mt-1.5 text-sm text-gray-600">{channel.text}</p>
                  <p className="mt-3 text-sm font-semibold text-blue-600">{channel.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Form + info */}
      <Reveal>
        <section className="bg-gray-50">
          <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                  {status === 'sent' ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-500">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-7 w-7">
                          <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      <h2 className="mt-5 text-xl font-bold text-gray-900">Message sent</h2>
                      <p className="mt-2 max-w-sm text-sm text-gray-600">
                        Thanks for reaching out — someone from our team will reply within one
                        business day.
                      </p>
                      <button
                        onClick={() => setStatus('idle')}
                        className="mt-6 text-sm font-semibold text-blue-600 hover:text-blue-700"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                            Name
                          </label>
                          <input
                            id="name"
                            type="text"
                            required
                            placeholder="Jane Cooper"
                            className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                            Email
                          </label>
                          <input
                            id="email"
                            type="email"
                            required
                            placeholder="jane@company.com"
                            className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-gray-700">
                          Company <span className="text-gray-400">(optional)</span>
                        </label>
                        <input
                          id="company"
                          type="text"
                          placeholder="Acme Logistics"
                          className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="topic" className="block text-sm font-medium text-gray-700">
                          What can we help with?
                        </label>
                        <select
                          id="topic"
                          defaultValue="Sales"
                          className="mt-1.5 w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        >
                          <option>Sales</option>
                          <option>Support</option>
                          <option>Book a demo</option>
                          <option>Something else</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                          Message
                        </label>
                        <textarea
                          id="message"
                          required
                          rows={5}
                          placeholder="Tell us about your delivery volume and what you're looking for…"
                          className="mt-1.5 w-full resize-none rounded-lg border border-gray-300 px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600 sm:w-auto"
                      >
                        Send message
                      </button>
                    </form>
                  )}
                </div>
              </div>

              <div className="lg:col-span-2">
                <h2 className="text-lg font-bold text-gray-900">Frequently asked</h2>
                <div className="mt-4 space-y-4">
                  {faqs.map((faq) => (
                    <div key={faq.q} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                      <h3 className="text-sm font-semibold text-gray-900">{faq.q}</h3>
                      <p className="mt-1.5 text-sm text-gray-600">{faq.a}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl bg-blue-500 p-5 text-white shadow-sm">
                  <h3 className="text-sm font-semibold">Rather see it live?</h3>
                  <p className="mt-1.5 text-sm text-blue-50">
                    Book a 20-minute demo with our team, no pressure to buy.
                  </p>
                  <Link
                    to="/pricing"
                    className="mt-4 inline-block rounded-lg bg-white px-4 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
                  >
                    View plans
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  )
}
