import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MailMute — Stop Junk Mail. All of It.',
  description:
    'MailMute uses AI to automatically unsubscribe you from physical junk mail, email spam, and data broker listings. One platform. Permanent results.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://mailmute.com'),
  openGraph: {
    title: 'MailMute — Stop Junk Mail. All of It.',
    description:
      'The average American receives 848 pieces of junk mail per year. MailMute stops it.',
    type: 'website',
    url: '/',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MailMute — Stop Junk Mail. All of It.',
    description: 'The average American receives 848 pieces of junk mail per year. MailMute stops it.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
