import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { sendWelcomeEmail } from '@/lib/resend'
import { randomBytes } from 'crypto'

function generateToken(): string {
  return randomBytes(32).toString('hex')
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { email, source } = body

    if (!email || typeof email !== 'string') {
      return NextResponse.json({ error: 'Email is required.' }, { status: 400 })
    }

    const normalizedEmail = email.trim().toLowerCase()

    if (!isValidEmail(normalizedEmail)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
    }

    // Check if already exists
    const { data: existing } = await supabaseAdmin
      .from('waitlist_signups')
      .select('id, confirmed')
      .eq('email', normalizedEmail)
      .single()

    if (existing) {
      return NextResponse.json(
        { message: 'Already on the waitlist.', alreadyExists: true },
        { status: 409 }
      )
    }

    const confirmationToken = generateToken()

    // Insert new waitlist entry
    const { error: insertError } = await supabaseAdmin.from('waitlist_signups').insert({
      email: normalizedEmail,
      confirmed: false,
      confirmation_token: confirmationToken,
      source: source || null,
    })

    if (insertError) {
      console.error('Supabase insert error:', insertError)
      return NextResponse.json({ error: 'Failed to join waitlist. Please try again.' }, { status: 500 })
    }

    // Send welcome email (fire and forget — don't block on email failure)
    sendWelcomeEmail(normalizedEmail, confirmationToken).catch((err) => {
      console.error('Failed to send welcome email:', err)
    })

    return NextResponse.json({ success: true, message: 'Check your email to confirm your spot.' })
  } catch (err) {
    console.error('Waitlist API error:', err)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}
