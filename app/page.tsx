import WaitlistForm from '@/components/WaitlistForm'
import { supabaseAdmin } from '@/lib/supabase'
import Link from 'next/link'

async function getWaitlistCount(): Promise<number> {
  try {
    const { count } = await supabaseAdmin
      .from('waitlist_signups')
      .select('*', { count: 'exact', head: true })
      .eq('confirmed', true)
    return count ?? 0
  } catch {
    return 0
  }
}

export const revalidate = 300 // revalidate every 5 minutes

export default async function Home() {
  const count = await getWaitlistCount()
  const displayCount = count > 0 ? count : '---'

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      {/* Nav */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-[#1E3A5F]">MailMute</span>
          <a
            href="#waitlist"
            className="px-4 py-2 bg-amber-400 hover:bg-amber-500 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Get early access
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-800 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
          <span className="w-2 h-2 bg-green-500 rounded-full inline-block"></span>
          {displayCount} people on the waitlist
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#1E3A5F] leading-tight mb-6">
          The average American receives{' '}
          <span className="text-[#4CAF82]">848 pieces</span>{' '}
          of junk mail per year.
          <br />
          <span className="text-gray-900">MailMute stops it.</span>
        </h1>

        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-12">
          One platform to kill physical junk mail, email spam, and data broker listings. Permanently.
          No more opting out one sender at a time.
        </p>

        <div className="max-w-lg mx-auto" id="waitlist">
          <WaitlistForm />
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#1E3A5F] mb-16">
            Three problems. One fix.
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-[#F9FAFB] border border-gray-100">
              <div className="w-12 h-12 bg-[#1E3A5F] rounded-xl flex items-center justify-center mb-6 text-2xl">
                📬
              </div>
              <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">Physical Mail</h3>
              <p className="text-gray-500 leading-relaxed">
                We submit opt-out requests to the DMA and hundreds of individual mailer suppression
                lists on your behalf. You give us your name and address. We handle the paperwork.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#F9FAFB] border border-gray-100">
              <div className="w-12 h-12 bg-[#4CAF82] rounded-xl flex items-center justify-center mb-6 text-2xl">
                📧
              </div>
              <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">Email</h3>
              <p className="text-gray-500 leading-relaxed">
                AI scans your inbox for newsletter and marketing senders. You approve unsubscribes in
                bulk. Read-only access — we never store email content, only sender metadata.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#F9FAFB] border border-gray-100">
              <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center mb-6 text-2xl">
                🛡️
              </div>
              <h3 className="text-xl font-bold text-[#1E3A5F] mb-3">Data Brokers</h3>
              <p className="text-gray-500 leading-relaxed">
                We identify which of the 600+ data brokers have your info and submit removal requests
                through CCPA/GDPR frameworks. We track completion and re-submit when brokers re-add
                you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#1E3A5F] mb-4">
            Simple pricing
          </h2>
          <p className="text-gray-500 text-center mb-16">
            Early access members lock in launch pricing.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Free */}
            <div className="p-8 rounded-2xl bg-white border border-gray-200">
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Free</p>
                <p className="text-4xl font-bold text-gray-900">$0</p>
                <p className="text-gray-400 text-sm mt-1">forever</p>
              </div>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> 5 email unsubscribes/mo
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> Basic DMA opt-out
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> 10 data broker removals
                </li>
              </ul>
            </div>

            {/* Pro */}
            <div className="p-8 rounded-2xl bg-[#1E3A5F] border border-[#1E3A5F] relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="bg-amber-400 text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              </div>
              <div className="mb-6">
                <p className="text-sm font-semibold text-blue-300 uppercase tracking-wider mb-2">Pro</p>
                <p className="text-4xl font-bold text-white">$9.99</p>
                <p className="text-blue-300 text-sm mt-1">per month</p>
              </div>
              <ul className="space-y-3 text-sm text-blue-100">
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> Unlimited email unsubscribes
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> Full physical mail opt-out
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> All 600+ data broker removals
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> Automatic re-suppression
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> Audit trail
                </li>
              </ul>
            </div>

            {/* Premium */}
            <div className="p-8 rounded-2xl bg-white border border-gray-200">
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Premium</p>
                <p className="text-4xl font-bold text-gray-900">$19.99</p>
                <p className="text-gray-400 text-sm mt-1">per month</p>
              </div>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> Everything in Pro
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> Family plan (5 members)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> Virtual mailbox integration
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#4CAF82]">✓</span> Priority processing
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white border-y border-gray-100 py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#1E3A5F] mb-16">
            Questions
          </h2>

          <div className="space-y-8">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-[#1E3A5F] mb-6">
            Ready to go quiet?
          </h2>
          <p className="text-xl text-gray-500 mb-10">
            Join {displayCount} people waiting for a world with less junk.
          </p>
          <WaitlistForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[#1E3A5F] font-bold">MailMute</span>
          <div className="flex items-center gap-6 text-sm text-gray-400">
            <Link href="/privacy" className="hover:text-gray-600 transition-colors">Privacy Policy</Link>
            <Link href="/data-handling" className="hover:text-gray-600 transition-colors">Data Handling</Link>
            <a href="mailto:hello@mailmute.com" className="hover:text-gray-600 transition-colors">Contact</a>
          </div>
          <p className="text-sm text-gray-300">© 2026 MailMute. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

const faqs = [
  {
    q: 'How does MailMute handle my data?',
    a: 'We store only what we need to do the work: your name, address, and email address. For email unsubscribes, we access your inbox in read-only mode and never store message content. We will never sell your data. See our full data handling policy.',
  },
  {
    q: 'How long does it take to stop junk mail?',
    a: 'Email unsubscribes take effect within hours to days. Physical mail suppression typically takes 6–12 weeks — the direct mail industry processes requests in bulk. Data broker removals vary by broker, from days to weeks. We track all of it and follow up.',
  },
  {
    q: 'What access do you need to my email?',
    a: 'Read-only access via OAuth (Google or Microsoft). We scan for senders to identify unsubscribe candidates and show them to you for approval. We never read email content, store messages, or take any action without your explicit approval.',
  },
  {
    q: 'Is this legal?',
    a: 'Yes. Opting out of junk mail and data broker listings is your legal right. We use established opt-out frameworks including DMA opt-out, CAN-SPAM, CCPA, and GDPR to process removals. MailMute acts as your authorized agent for these requests.',
  },
  {
    q: 'Will the junk mail come back?',
    a: 'Some mailers and brokers re-add people over time. Pro and Premium plans include automatic re-suppression — we re-check and resubmit removal requests periodically so you stay off the lists.',
  },
]
