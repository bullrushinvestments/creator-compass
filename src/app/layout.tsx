import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Creator Compass',
  description: 'AI-powered content intelligence platform that analyzes your competitors' content performance across all platforms and generates personalized content calendars with viral prediction scores. It's like having a team of data analysts and content strategists working 24/7 to keep you ahead of trends.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
