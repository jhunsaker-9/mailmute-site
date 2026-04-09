import { Resend } from 'resend'

export const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL = 'MailMute <hello@mailmute.com>'
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://mailmute.com'

export async function sendWelcomeEmail(email: string, confirmationToken: string) {
  const confirmUrl = `${APP_URL}/api/waitlist/confirm?token=${confirmationToken}&email=${encodeURIComponent(email)}`

  return resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: "You're on the MailMute waitlist 🎉",
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to MailMute</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F9FAFB; margin: 0; padding: 40px 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; padding: 40px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <div style="margin-bottom: 32px;">
      <span style="font-size: 24px; font-weight: 700; color: #1E3A5F;">MailMute</span>
    </div>
    <h1 style="font-size: 28px; font-weight: 700; color: #111827; margin: 0 0 16px;">You're on the list.</h1>
    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 24px;">
      Thanks for signing up. One quick step — confirm your email so we can keep you posted when we launch.
    </p>
    <a href="${confirmUrl}" style="display: inline-block; background: #F59E0B; color: white; font-weight: 600; font-size: 16px; padding: 14px 28px; border-radius: 8px; text-decoration: none; margin-bottom: 32px;">
      Confirm my spot →
    </a>
    <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 32px 0;">
    <p style="font-size: 14px; color: #9CA3AF; line-height: 1.5;">
      The average American receives 848 pieces of junk mail per year. MailMute is building the fix.
      We'll reach out with updates — no spam, ever.
    </p>
    <p style="font-size: 12px; color: #D1D5DB; margin-top: 16px;">
      If you didn't sign up for MailMute, you can safely ignore this email.
    </p>
  </div>
</body>
</html>
    `.trim(),
  })
}

export async function sendProblemStoryEmail(email: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: "The junk mail industry doesn't want you to read this",
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F9FAFB; margin: 0; padding: 40px 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; padding: 40px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <div style="margin-bottom: 32px;">
      <span style="font-size: 24px; font-weight: 700; color: #1E3A5F;">MailMute</span>
    </div>
    <h1 style="font-size: 24px; font-weight: 700; color: #111827; margin: 0 0 20px;">
      848 pieces per year.
    </h1>
    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 16px;">
      That's how much physical junk mail the average American receives annually. Not emails — actual paper, stuffed in your mailbox, that you sort through and throw away. Every week. Forever.
    </p>
    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 16px;">
      The direct mail industry sends 77 billion pieces of mail per year in the US alone. It's a $44B industry built on your attention — and your address.
    </p>
    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 16px;">
      And that's before we get to your inbox. Or the 600+ data brokers who buy and sell your personal information, feeding the whole machine.
    </p>
    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 24px;">
      Existing tools let you opt out — one sender at a time, one form at a time, across hundreds of websites with dark patterns designed to exhaust you into giving up.
    </p>
    <div style="background: #F0FDF4; border-left: 4px solid #4CAF82; padding: 20px 24px; border-radius: 4px; margin-bottom: 24px;">
      <p style="font-size: 16px; color: #1E3A5F; font-weight: 600; margin: 0;">
        MailMute is building the thing that should already exist: one place to kill physical mail, spam email, and data broker listings. Permanently.
      </p>
    </div>
    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 16px;">
      More soon. Stay tuned.
    </p>
    <p style="font-size: 16px; color: #1E3A5F; font-weight: 600;">— The MailMute Team</p>
    <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 32px 0;">
    <p style="font-size: 12px; color: #D1D5DB;">You're on the MailMute waitlist. <a href="${APP_URL}/unsubscribe?email=${encodeURIComponent(email)}" style="color: #9CA3AF;">Unsubscribe</a></p>
  </div>
</body>
</html>
    `.trim(),
  })
}

export async function sendHowItWorksEmail(email: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: "Here's how MailMute actually works",
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F9FAFB; margin: 0; padding: 40px 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; padding: 40px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <div style="margin-bottom: 32px;">
      <span style="font-size: 24px; font-weight: 700; color: #1E3A5F;">MailMute</span>
    </div>
    <h1 style="font-size: 24px; font-weight: 700; color: #111827; margin: 0 0 20px;">Behind the scenes</h1>
    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 24px;">
      A few people asked how MailMute actually works without requiring a ton of access or trust. Fair question. Here's the honest answer.
    </p>

    <div style="margin-bottom: 24px;">
      <h2 style="font-size: 18px; font-weight: 700; color: #1E3A5F; margin: 0 0 12px;">📬 Physical Mail</h2>
      <p style="font-size: 15px; color: #4B5563; line-height: 1.6; margin: 0;">
        We submit opt-out requests on your behalf to the DMA (Direct Marketing Association) and individual mailer suppression lists. You give us your name and address. We handle the paperwork. No mail access required.
      </p>
    </div>

    <div style="margin-bottom: 24px;">
      <h2 style="font-size: 18px; font-weight: 700; color: #1E3A5F; margin: 0 0 12px;">📧 Email</h2>
      <p style="font-size: 15px; color: #4B5563; line-height: 1.6; margin: 0;">
        AI scans your inbox for newsletter and marketing senders. You approve unsubscribes in bulk. We don't store email content — only sender metadata. Read-only access, revokable anytime.
      </p>
    </div>

    <div style="margin-bottom: 32px;">
      <h2 style="font-size: 18px; font-weight: 700; color: #1E3A5F; margin: 0 0 12px;">🛡️ Data Brokers</h2>
      <p style="font-size: 15px; color: #4B5563; line-height: 1.6; margin: 0;">
        We identify which of the 600+ data brokers have your info and submit removal requests through their opt-out processes. This is legal under CCPA/GDPR frameworks. We track completion and re-submit when brokers re-add you.
      </p>
    </div>

    <div style="background: #EFF6FF; padding: 20px 24px; border-radius: 8px; margin-bottom: 24px;">
      <p style="font-size: 15px; color: #1E3A5F; font-weight: 600; margin: 0 0 8px;">Privacy is the product.</p>
      <p style="font-size: 14px; color: #4B5563; margin: 0; line-height: 1.5;">
        We will never sell your data. We make money from subscriptions, not advertising. Full data handling details at mailmute.com/data-handling.
      </p>
    </div>

    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 16px;">
      Beta is getting close. We'll be in touch.
    </p>
    <p style="font-size: 16px; color: #1E3A5F; font-weight: 600;">— The MailMute Team</p>
    <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 32px 0;">
    <p style="font-size: 12px; color: #D1D5DB;">You're on the MailMute waitlist. <a href="${APP_URL}/unsubscribe?email=${encodeURIComponent(email)}" style="color: #9CA3AF;">Unsubscribe</a></p>
  </div>
</body>
</html>
    `.trim(),
  })
}

export async function sendEarlyAccessEmail(email: string, accessUrl: string) {
  return resend.emails.send({
    from: FROM_EMAIL,
    to: email,
    subject: 'Your MailMute early access is ready',
    html: `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F9FAFB; margin: 0; padding: 40px 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; padding: 40px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
    <div style="margin-bottom: 32px;">
      <span style="font-size: 24px; font-weight: 700; color: #1E3A5F;">MailMute</span>
    </div>
    <h1 style="font-size: 28px; font-weight: 700; color: #111827; margin: 0 0 16px;">You're in. 🎉</h1>
    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 16px;">
      You signed up early. That paid off — you're getting first access to MailMute before we open to the public.
    </p>
    <p style="font-size: 16px; color: #4B5563; line-height: 1.6; margin: 0 0 32px;">
      Click below to activate your account. The link expires in 72 hours.
    </p>
    <a href="${accessUrl}" style="display: inline-block; background: #F59E0B; color: white; font-weight: 600; font-size: 16px; padding: 14px 28px; border-radius: 8px; text-decoration: none; margin-bottom: 32px;">
      Activate my account →
    </a>
    <p style="font-size: 15px; color: #6B7280; line-height: 1.6;">
      As an early access user, your feedback shapes what we build next. We're listening.
    </p>
    <p style="font-size: 16px; color: #1E3A5F; font-weight: 600;">— The MailMute Team</p>
    <hr style="border: none; border-top: 1px solid #E5E7EB; margin: 32px 0;">
    <p style="font-size: 12px; color: #D1D5DB;">You're receiving this because you joined the MailMute waitlist.</p>
  </div>
</body>
</html>
    `.trim(),
  })
}
