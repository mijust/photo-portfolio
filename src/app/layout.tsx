import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Urban Pixels - Photography Portfolio',
  description: 'Street, City and Nature Photography by Urban Pixels',
  keywords: 'photography, street photography, urban, nature, portfolio',
  authors: [{ name: 'Urban Pixels' }],
  openGraph: {
    title: 'Urban Pixels - Photography Portfolio',
    description: 'Street, City and Nature Photography',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
