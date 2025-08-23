'use client'

import { motion } from 'framer-motion'
import { Camera, Filter, User } from 'lucide-react'

interface NavigationProps {
  filter: string
  setFilter: (filter: string) => void
  photoCount: number
}

export default function Navigation({ filter, setFilter, photoCount }: NavigationProps) {
  const categories = [
    { id: 'all', label: 'All', count: photoCount },
    { id: 'street', label: 'Street', count: 0 },
    { id: 'city', label: 'City', count: 0 },
    { id: 'nature', label: 'Nature', count: 0 },
    { id: 'portrait', label: 'Portrait', count: 0 }
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Camera className="h-6 w-6" />
            <span className="text-xl font-bold">Urban Pixels</span>
          </motion.div>

          {/* Filter Buttons */}
          <div className="hidden md:flex items-center space-x-1">
            {categories.map((category, index) => (
              <motion.button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  filter === category.id
                    ? 'bg-black text-white'
                    : 'text-gray-600 hover:text-black hover:bg-gray-50'
                }`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
                {category.id === filter && (
                  <motion.span 
                    className="ml-2 text-xs"
                    layoutId="photoCount"
                  >
                    ({photoCount})
                  </motion.span>
                )}
              </motion.button>
            ))}
          </div>

          {/* Mobile Filter */}
          <div className="md:hidden">
            <button className="p-2 rounded-lg hover:bg-gray-50">
              <Filter className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
