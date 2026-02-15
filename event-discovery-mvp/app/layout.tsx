import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Evented.live - The Pulse of Student Life in Tunisia',
  description:
    'Discover, join, and lead student events across Tunisia. Find engineering congresses, startup weekends, workshops, and campus fairs all in one place.',
}

export const viewport: Viewport = {
  themeColor: '#010B13',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
