import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — MailMute',
  description: 'MailMute privacy policy. How we collect, use, and protect your data.',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <nav className="border-b border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <Link href="/" className="text-xl font-bold text-[#1E3A5F]">MailMute</Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-bold text-[#1E3A5F] mb-4">Privacy Policy</h1>
        <p className="text-gray-400 text-sm mb-12">Last updated: April 2026</p>

        <div className="prose prose-gray max-w-none space-y-10">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Overview</h2>
            <p className="text-gray-600 leading-relaxed">
              MailMute is a privacy tool. Our entire business is built on the premise that your data
              belongs to you. This policy explains exactly what we collect, why we collect it, and
              how we use it. We do not sell your data. We do not share your data with advertisers. We
              never will.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">What We Collect</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Account Information</h3>
                <p className="text-gray-600 leading-relaxed">
                  Name, email address, and mailing address (required for physical mail opt-outs). We
                  store this in encrypted form on Supabase infrastructure in the United States.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Email Inbox Access</h3>
                <p className="text-gray-600 leading-relaxed">
                  For email unsubscribe features, we request read-only OAuth access to your inbox.
                  We scan sender metadata (from address, subject line patterns) to identify marketing
                  senders. We do not read, store, or process the content of your emails. Access is
                  revocable at any time from your Google/Microsoft account settings.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Usage Data</h3>
                <p className="text-gray-600 leading-relaxed">
                  Basic usage analytics: pages visited, features used, signup source. This helps us
                  understand what's working. We do not use third-party advertising analytics.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">How We Use It</h2>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-[#4CAF82] mt-0.5 shrink-0">✓</span>
                Submit opt-out requests to mailers, data brokers, and suppression registries on your behalf
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#4CAF82] mt-0.5 shrink-0">✓</span>
                Send transactional emails (confirmation, status updates, nurture sequence)
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#4CAF82] mt-0.5 shrink-0">✓</span>
                Maintain an audit trail of actions taken on your behalf
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#4CAF82] mt-0.5 shrink-0">✓</span>
                Improve our service based on aggregate usage patterns
              </li>
            </ul>
            <div className="mt-6 p-5 bg-red-50 border border-red-100 rounded-xl">
              <p className="text-red-800 font-semibold text-sm">We will never:</p>
              <ul className="mt-3 space-y-2 text-sm text-red-700">
                <li>• Sell your data to third parties</li>
                <li>• Share your data with advertisers</li>
                <li>• Use your data to train AI models without explicit consent</li>
                <li>• Retain inbox access beyond what's needed for the task</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Data Retention</h2>
            <p className="text-gray-600 leading-relaxed">
              We retain your account data for as long as you have an active account, plus 30 days
              after deletion to complete any in-progress opt-out requests. Inbox OAuth tokens are
              revoked immediately upon account deletion. You can request data export or deletion at
              any time by emailing{' '}
              <a href="mailto:privacy@mailmute.com" className="text-[#1E3A5F] underline">
                privacy@mailmute.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Security</h2>
            <p className="text-gray-600 leading-relaxed">
              Data is encrypted in transit (TLS 1.3) and at rest (AES-256). We use Supabase for
              database storage with row-level security policies. Service credentials are stored in
              environment variables, never in code. We do not store payment card data — billing is
              handled by Stripe.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Your Rights</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Under CCPA, GDPR, and similar frameworks, you have the right to:
            </p>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="text-[#4CAF82] mt-0.5 shrink-0">✓</span>
                Access a copy of your personal data
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#4CAF82] mt-0.5 shrink-0">✓</span>
                Request correction of inaccurate data
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#4CAF82] mt-0.5 shrink-0">✓</span>
                Request deletion of your account and data
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#4CAF82] mt-0.5 shrink-0">✓</span>
                Revoke OAuth access at any time
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#4CAF82] mt-0.5 shrink-0">✓</span>
                Opt out of non-essential communications
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed mt-4">
              Contact us at{' '}
              <a href="mailto:privacy@mailmute.com" className="text-[#1E3A5F] underline">
                privacy@mailmute.com
              </a>{' '}
              to exercise any of these rights.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Contact</h2>
            <p className="text-gray-600 leading-relaxed">
              Questions about this policy? Email{' '}
              <a href="mailto:privacy@mailmute.com" className="text-[#1E3A5F] underline">
                privacy@mailmute.com
              </a>
              . We respond within 48 hours.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-gray-100 bg-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link href="/" className="text-[#1E3A5F] font-bold">MailMute</Link>
          <Link href="/data-handling" className="text-sm text-gray-400 hover:text-gray-600">Data Handling →</Link>
        </div>
      </footer>
    </div>
  )
}
