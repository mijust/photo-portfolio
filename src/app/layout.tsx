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

import Navigation from '@/components/Navigation'
import Providers from '@/components/Providers'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navigation />
            <main className="flex-grow">{children}</main>
            <footer className="bg-gray-800 text-white p-4 text-center">
              <p>© 2024 Urban Pixels. All rights reserved.</p>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  )
}
