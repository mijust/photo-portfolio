'use client'

import { motion } from 'framer-motion'
import { Camera, Filter } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

interface NavigationProps {
  pageType: 'landing' | 'gallery'
  filter?: string
  setFilter?: (filter: string) => void
  photoCount?: number
}

export default function Navigation({ pageType, filter, setFilter, photoCount }: NavigationProps) {
  const pathname = usePathname()

  const galleryCategories = [
    { id: 'all', label: 'All' },
    { id: 'street', label: 'Street' },
    { id: 'city', label: 'City' },
    { id: 'nature', label: 'Nature' },
    { id: 'portrait', label: 'Portrait' }
  ]

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/photos', label: 'Gallery' },
    { href: '/about', label: 'About' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-gray-200/80">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" passHref legacyBehavior>
            <motion.a
              className="flex items-center space-x-2 cursor-pointer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Camera className="h-6 w-6 text-[#1a202c]" />
              <span className="text-xl font-bold text-[#1a202c]">Urban Pixels</span>
            </motion.a>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {pageType === 'gallery' && setFilter && (
              // Gallery filter buttons
              galleryCategories.map((category, index) => (
                <motion.button
                  key={category.id}
                  onClick={() => setFilter(category.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === category.id
                      ? 'bg-[#1a202c] text-white'
                      : 'text-gray-600 hover:text-black hover:bg-gray-100'
                  }`}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  {category.label}
                  {filter === category.id && photoCount !== undefined && (
                    <motion.span
                      className="ml-2 text-xs opacity-80"
                      layoutId="photoCount"
                    >
                      ({photoCount})
                    </motion.span>
                  )}
                </motion.button>
              ))
            )}

            {pageType === 'landing' && (
              // Landing page links
              navLinks.map((link, index) => (
                <Link href={link.href} key={link.href} passHref legacyBehavior>
                   <motion.a
                    className={`px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                      pathname === link.href
                        ? 'text-[#1a202c] font-semibold'
                        : 'text-gray-600 hover:text-black'
                    }`}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    {link.label}
                  </motion.a>
                </Link>
              ))
            )}
          </div>

          {/* Mobile Navigation Trigger */}
          <div className="md:hidden">
            <button className="p-2 rounded-lg hover:bg-gray-100">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
