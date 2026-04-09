'use client'

import { useState } from 'react'

export default function WaitlistForm({ className }: { className?: string }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || state === 'loading') return

    setState('loading')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'landing-page' }),
      })

      const data = await res.json()

      if (res.ok) {
        setState('success')
        setMessage("You're in. Check your email to confirm your spot.")
        setEmail('')
      } else if (res.status === 409) {
        setState('success')
        setMessage("You're already on the list. Check your inbox for the confirmation.")
      } else {
        setState('error')
        setMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setState('error')
      setMessage('Something went wrong. Please try again.')
    }
  }

  if (state === 'success') {
    return (
      <div className={`${className} flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-6 py-4`}>
        <svg className="w-5 h-5 text-green-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        <p className="text-green-800 font-medium">{message}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="flex-1 px-4 py-3 rounded-lg border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent bg-white text-base"
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          className="px-6 py-3 bg-amber-400 hover:bg-amber-500 text-white font-semibold rounded-lg transition-colors disabled:opacity-60 text-base whitespace-nowrap"
        >
          {state === 'loading' ? 'Joining...' : 'Get early access →'}
        </button>
      </div>
      {state === 'error' && (
        <p className="mt-2 text-sm text-red-600">{message}</p>
      )}
      <p className="mt-3 text-xs text-gray-400">
        No spam. No selling your data. Unsubscribe anytime.
      </p>
    </form>
  )
}
