import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Data Handling — MailMute',
  description: 'Transparent details on how MailMute handles your personal data in opt-out operations.',
}

export default function DataHandlingPage() {
  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <nav className="border-b border-gray-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <Link href="/" className="text-xl font-bold text-[#1E3A5F]">MailMute</Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h1 className="text-4xl font-bold text-[#1E3A5F] mb-4">Data Handling</h1>
        <p className="text-gray-500 mb-2">Transparent, technical details on what we do with your information.</p>
        <p className="text-gray-400 text-sm mb-12">Last updated: April 2026</p>

        <div className="space-y-12">
          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Physical Mail Opt-Out</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-y border-gray-100">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Data Used</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Where Sent</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Retention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr>
                    <td className="py-3 px-4 text-gray-600">Full name</td>
                    <td className="py-3 px-4 text-gray-600">DMA opt-out registry, individual mailer lists</td>
                    <td className="py-3 px-4 text-gray-600">Until account deletion</td>
                  </tr>
                  <tr className="bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-600">Mailing address</td>
                    <td className="py-3 px-4 text-gray-600">Same as above</td>
                    <td className="py-3 px-4 text-gray-600">Until account deletion</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-600">Suppression confirmation</td>
                    <td className="py-3 px-4 text-gray-600">Stored in your audit trail</td>
                    <td className="py-3 px-4 text-gray-600">5 years (compliance record)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Email Unsubscribe</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-y border-gray-100">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Data Accessed</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">What We Do</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">What We Don&apos;t Do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  <tr>
                    <td className="py-3 px-4 text-gray-600">Sender email addresses</td>
                    <td className="py-3 px-4 text-gray-600">Identify marketing/newsletter senders</td>
                    <td className="py-3 px-4 text-gray-600">Store message content</td>
                  </tr>
                  <tr className="bg-gray-50/50">
                    <td className="py-3 px-4 text-gray-600">Subject line metadata</td>
                    <td className="py-3 px-4 text-gray-600">Pattern matching for batch unsubscribe</td>
                    <td className="py-3 px-4 text-gray-600">Read personal email content</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-gray-600">List-Unsubscribe headers</td>
                    <td className="py-3 px-4 text-gray-600">One-click unsubscribe execution</td>
                    <td className="py-3 px-4 text-gray-600">Share sender data with third parties</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              OAuth access is read-only. You can revoke it at any time from{' '}
              <a href="https://myaccount.google.com/permissions" className="text-[#1E3A5F] underline" target="_blank" rel="noopener noreferrer">
                Google Account Permissions
              </a>{' '}
              or{' '}
              <a href="https://account.microsoft.com/privacy" className="text-[#1E3A5F] underline" target="_blank" rel="noopener noreferrer">
                Microsoft Account Privacy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Data Broker Removals</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use your name, address, phone number (optional), and date of birth (optional) to
              identify your records across data broker databases. This information is sent directly
              to each broker's opt-out endpoint — we do not share it with other third parties.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Removal requests are submitted under CCPA (California Consumer Privacy Act), GDPR, and
              broker-specific opt-out processes. We maintain a log of submissions and confirmations in
              your account audit trail.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Infrastructure</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white border border-gray-100 rounded-xl">
                <span className="text-xl">🗄️</span>
                <div>
                  <p className="font-semibold text-gray-800">Database</p>
                  <p className="text-sm text-gray-500">Supabase (PostgreSQL) — hosted in US-East. Row-level security. AES-256 encryption at rest.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white border border-gray-100 rounded-xl">
                <span className="text-xl">✉️</span>
                <div>
                  <p className="font-semibold text-gray-800">Email Delivery</p>
                  <p className="text-sm text-gray-500">Resend (transactional email). Email content is not logged by Resend beyond standard delivery metadata.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white border border-gray-100 rounded-xl">
                <span className="text-xl">🌐</span>
                <div>
                  <p className="font-semibold text-gray-800">Hosting</p>
                  <p className="text-sm text-gray-500">Vercel. All traffic served over TLS 1.3. No request logging beyond standard access logs.</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white border border-gray-100 rounded-xl">
                <span className="text-xl">💳</span>
                <div>
                  <p className="font-semibold text-gray-800">Payments</p>
                  <p className="text-sm text-gray-500">Stripe. We never store card numbers. Stripe is PCI-DSS Level 1 certified.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Questions</h2>
            <p className="text-gray-600">
              Email{' '}
              <a href="mailto:privacy@mailmute.com" className="text-[#1E3A5F] underline">
                privacy@mailmute.com
              </a>{' '}
              with any questions about how we handle your data.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-gray-100 bg-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link href="/" className="text-[#1E3A5F] font-bold">MailMute</Link>
          <Link href="/privacy" className="text-sm text-gray-400 hover:text-gray-600">Privacy Policy →</Link>
        </div>
      </footer>
    </div>
  )
}
