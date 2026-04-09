import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://mailmute.com'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const token = searchParams.get('token')
  const email = searchParams.get('email')

  if (!token || !email) {
    return NextResponse.redirect(`${APP_URL}?confirmed=false&reason=missing`)
  }

  const { data, error } = await supabaseAdmin
    .from('waitlist_signups')
    .select('id, confirmed')
    .eq('email', email.toLowerCase())
    .eq('confirmation_token', token)
    .single()

  if (error || !data) {
    return NextResponse.redirect(`${APP_URL}?confirmed=false&reason=invalid`)
  }

  if (data.confirmed) {
    return NextResponse.redirect(`${APP_URL}?confirmed=already`)
  }

  await supabaseAdmin
    .from('waitlist_signups')
    .update({ confirmed: true, confirmation_token: null })
    .eq('id', data.id)

  return NextResponse.redirect(`${APP_URL}?confirmed=true`)
}
