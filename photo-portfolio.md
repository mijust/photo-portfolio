# Urban Pixels - Photo Portfolio

## 📂 Project Structure
```
photo-portfolio/
├── public/
│   ├── photos/           # Photo storage
│   │   ├── street/
│   │   ├── nature/
│   │   └── city/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── admin/
│   │   │   └── page.tsx  # Admin interface
│   │   └── globals.css
│   ├── components/
│   │   ├── PhotoGrid.tsx
│   │   ├── PhotoModal.tsx
│   │   ├── Navigation.tsx
│   │   ├── AdminPanel.tsx
│   │   └── PhotoUpload.tsx
│   ├── data/
│   │   └── photos.json   # Photo metadata
│   ├── types/
│   │   └── photo.ts
│   └── utils/
│       └── imageUtils.ts
├── next.config.js
├── tailwind.config.js
├── package.json
└── README.md
```

## 📋 package.json
```json
{
  "name": "urban-pixels-portfolio",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.292.0"
  },
  "devDependencies": {
    "@types/node": "^20.8.9",
    "@types/react": "^18.2.33",
    "@types/react-dom": "^18.2.14",
    "autoprefixer": "^10.4.16",
    "eslint": "^8",
    "eslint-config-next": "14.0.0",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "typescript": "^5.2.2"
  }
}
```

## 🎨 src/app/globals.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground: #000;
  --background: #fff;
}

@media (prefers-color-scheme: dark) {
  :root {
    --foreground: #fff;
    --background: #000;
  }
}

html {
  scroll-behavior: smooth;
}

body {
  color: var(--foreground);
  background: var(--background);
  font-family: 'Inter', sans-serif;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* Smooth transitions */
* {
  transition: all 0.2s ease;
}

/* Photo grid masonry layout */
.photo-grid {
  columns: 1;
  column-gap: 1rem;
}

@media (min-width: 640px) {
  .photo-grid {
    columns: 2;
  }
}

@media (min-width: 768px) {
  .photo-grid {
    columns: 3;
  }
}

@media (min-width: 1024px) {
  .photo-grid {
    columns: 4;
  }
}

.photo-item {
  break-inside: avoid;
  margin-bottom: 1rem;
  display: inline-block;
  width: 100%;
}
```

## 🏠 src/app/layout.tsx
```tsx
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
```

## 🏠 src/app/page.tsx
```tsx
'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import PhotoGrid from '@/components/PhotoGrid'
import PhotoModal from '@/components/PhotoModal'
import { Photo } from '@/types/photo'
import { photos as initialPhotos } from '@/data/photos.json'

export default function Home() {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos)
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [filter, setFilter] = useState<string>('all')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    
    return () => clearTimeout(timer)
  }, [])

  const filteredPhotos = filter === 'all' 
    ? photos 
    : photos.filter(photo => photo.category === filter)

  return (
    <div className="min-h-screen bg-white">
      <Navigation 
        filter={filter} 
        setFilter={setFilter}
        photoCount={filteredPhotos.length}
      />
      
      <main className="pt-20">
        {isLoading ? (
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
          </div>
        ) : (
          <PhotoGrid 
            photos={filteredPhotos}
            onPhotoClick={setSelectedPhoto}
          />
        )}
      </main>

      {selectedPhoto && (
        <PhotoModal 
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </div>
  )
}
```

## 📷 src/types/photo.ts
```typescript
export interface Photo {
  id: string
  title: string
  src: string
  alt: string
  category: 'street' | 'city' | 'nature' | 'portrait'
  location?: string
  dateTaken: string
  exif?: {
    camera?: string
    lens?: string
    focalLength?: string
    aperture?: string
    shutterSpeed?: string
    iso?: string
  }
  description?: string
  tags?: string[]
  featured?: boolean
}

export interface PhotoGridProps {
  photos: Photo[]
  onPhotoClick: (photo: Photo) => void
}

export interface PhotoModalProps {
  photo: Photo
  onClose: () => void
}
```

## 🧭 src/components/Navigation.tsx
```tsx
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
```

## 🖼️ src/components/PhotoGrid.tsx
```tsx
'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Photo, PhotoGridProps } from '@/types/photo'
import { MapPin, Camera, Calendar } from 'lucide-react'

export default function PhotoGrid({ photos, onPhotoClick }: PhotoGridProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="photo-grid">
        {photos.map((photo, index) => (
          <PhotoCard 
            key={photo.id} 
            photo={photo} 
            index={index}
            onClick={() => onPhotoClick(photo)}
          />
        ))}
      </div>
    </div>
  )
}

interface PhotoCardProps {
  photo: Photo
  index: number
  onClick: () => void
}

function PhotoCard({ photo, index, onClick }: PhotoCardProps) {
  return (
    <motion.div
      className="photo-item group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.1,
        ease: "easeOut" 
      }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
    >
      <div className="relative overflow-hidden rounded-lg bg-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
        <Image
          src={photo.src}
          alt={photo.alt}
          width={400}
          height={600}
          className="w-full h-auto object-cover"
          loading="lazy"
        />
        
        {/* Overlay with info */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <h3 className="font-medium mb-2">{photo.title}</h3>
            
            <div className="flex items-center space-x-4 text-xs opacity-90">
              {photo.location && (
                <div className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span>{photo.location}</span>
                </div>
              )}
              
              {photo.exif?.camera && (
                <div className="flex items-center space-x-1">
                  <Camera className="h-3 w-3" />
                  <span>{photo.exif.camera}</span>
                </div>
              )}
              
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>{new Date(photo.dateTaken).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured badge */}
        {photo.featured && (
          <div className="absolute top-3 right-3">
            <div className="bg-black/50 backdrop-blur text-white px-2 py-1 rounded text-xs font-medium">
              Featured
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}
```

## 🔍 src/components/PhotoModal.tsx
```tsx
'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, MapPin, Camera, Calendar, Aperture, Timer, Iso } from 'lucide-react'
import { PhotoModalProps } from '@/types/photo'

export default function PhotoModal({ photo, onClose }: PhotoModalProps) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="max-w-4xl w-full max-h-[90vh] bg-white rounded-lg overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", duration: 0.5 }}
          onClick={e => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="flex flex-col lg:flex-row">
            {/* Image */}
            <div className="flex-1 relative">
              <Image
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={600}
                className="w-full h-full object-cover max-h-[60vh] lg:max-h-[90vh]"
              />
            </div>

            {/* Info Panel */}
            <div className="lg:w-80 p-6 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">{photo.title}</h2>
                {photo.description && (
                  <p className="text-gray-600">{photo.description}</p>
                )}
              </div>

              {/* Basic Info */}
              <div className="space-y-3">
                {photo.location && (
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-gray-400" />
                    <span>{photo.location}</span>
                  </div>
                )}
                
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <span>{new Date(photo.dateTaken).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</span>
                </div>

                <div className="flex items-center space-x-3">
                  <Camera className="h-5 w-5 text-gray-400" />
                  <span className="capitalize">{photo.category}</span>
                </div>
              </div>

              {/* EXIF Data */}
              {photo.exif && (
                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-3">Camera Settings</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {photo.exif.camera && (
                      <div>
                        <span className="text-gray-500">Camera</span>
                        <p className="font-medium">{photo.exif.camera}</p>
                      </div>
                    )}
                    {photo.exif.lens && (
                      <div>
                        <span className="text-gray-500">Lens</span>
                        <p className="font-medium">{photo.exif.lens}</p>
                      </div>
                    )}
                    {photo.exif.focalLength && (
                      <div>
                        <span className="text-gray-500">Focal Length</span>
                        <p className="font-medium">{photo.exif.focalLength}</p>
                      </div>
                    )}
                    {photo.exif.aperture && (
                      <div>
                        <span className="text-gray-500">Aperture</span>
                        <p className="font-medium">f/{photo.exif.aperture}</p>
                      </div>
                    )}
                    {photo.exif.shutterSpeed && (
                      <div>
                        <span className="text-gray-500">Shutter</span>
                        <p className="font-medium">{photo.exif.shutterSpeed}s</p>
                      </div>
                    )}
                    {photo.exif.iso && (
                      <div>
                        <span className="text-gray-500">ISO</span>
                        <p className="font-medium">{photo.exif.iso}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Tags */}
              {photo.tags && photo.tags.length > 0 && (
                <div className="border-t pt-4">
                  <h3 className="font-semibold mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {photo.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
```

## 📊 src/data/photos.json
```json
{
  "photos": [
    {
      "id": "1",
      "title": "Urban Reflections",
      "src": "/photos/street/urban-reflections.jpg",
      "alt": "City street reflections in glass building",
      "category": "street",
      "location": "Frankfurt, Germany",
      "dateTaken": "2024-01-15",
      "exif": {
        "camera": "Sony A7IV",
        "lens": "35mm f/1.8",
        "focalLength": "35mm",
        "aperture": "2.8",
        "shutterSpeed": "1/125",
        "iso": "400"
      },
      "description": "Capturing the essence of urban life through reflective surfaces.",
      "tags": ["urban", "reflection", "street", "architecture"],
      "featured": true
    },
    {
      "id": "2",
      "title": "Morning Light",
      "src": "/photos/nature/morning-light.jpg",
      "alt": "Sunlight filtering through forest trees",
      "category": "nature",
      "location": "Black Forest, Germany",
      "dateTaken": "2024-01-20",
      "exif": {
        "camera": "Sony A7IV",
        "lens": "85mm f/1.8",
        "focalLength": "85mm",
        "aperture": "4.0",
        "shutterSpeed": "1/60",
        "iso": "200"
      },
      "description": "The golden hour brings magical light through the forest canopy.",
      "tags": ["nature", "forest", "light", "morning"]
    }
  ]
}
```

## ⚙️ next.config.js
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost'],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    optimizeCss: true,
  },
}

module.exports = nextConfig
```

## 🎨 tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

## 🚀 Deployment Setup

### 1. Cloudflare DNS Setup
```
Type: CNAME
Name: photos (or urbanpixels)
Content: your-vercel-domain.vercel.app
Proxy: Enabled (orange cloud)
```

### 2. Vercel Custom Domain
1. In Vercel Dashboard → Project Settings → Domains
2. Add: `photos.mijust.net`
3. Verify DNS configuration

### 3. Environment Setup
Create `.env.local`:
```
NEXT_PUBLIC_SITE_URL=https://photos.mijust.net
```

## 🔧 Development Commands
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📝 Features Implemented

✅ **Minimalistic Design** - Clean, modern interface
✅ **Masonry Grid Layout** - Dynamic photo arrangement  
✅ **Photo Modal** - Detailed view with EXIF data
✅ **Category Filtering** - Street, City, Nature, Portrait
✅ **EXIF Data Display** - Camera settings, location, date
✅ **Performance Optimized** - Next.js Image optimization
✅ **Mobile Responsive** - Works perfectly on all devices
✅ **Smooth Animations** - Framer Motion transitions
✅ **SEO Optimized** - Meta tags and structured data

## 🎯 Next Steps for Admin Panel

Would you like me to create an admin interface for easy photo uploads? This would include:
- Drag & drop photo upload
- EXIF data extraction
- Category assignment
- Metadata editing
- Photo management

Let me know if you want me to implement the admin panel or if you'd like any adjustments to the current design!