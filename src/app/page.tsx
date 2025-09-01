'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { photos as allPhotos, categories } from '@/data/photos'
import PhotoGrid from '@/components/PhotoGrid'
import PhotoModal from '@/components/PhotoModal'
import { Photo } from '@/types/photo'
import Navigation from '@/components/Navigation'
import Image from 'next/image'

export default function LandingPage() {
  const featuredPhoto = {
    src: "/photos/street/Fraport_Bridge_2.jpg"
  }

  const featuredPhotos = allPhotos.filter(p => p.featured)
  const categoryImages = {
    street: allPhotos.find(p => p.category === 'street')?.src,
    city: allPhotos.find(p => p.category === 'city')?.src,
    nature: allPhotos.find(p => p.category === 'nature')?.src,
    portrait: allPhotos.find(p => p.category === 'portrait')?.src,
  }
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)

  return (
    <main className="bg-[#F8F9FA] text-[#1a202c]">
      <Navigation pageType="landing" />
      {/* Hero Section */}
      <section
        className="h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: `url(${featuredPhoto.src})` }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
        <div className="relative z-10 text-center text-white p-4">
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Urban Pixels
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl font-medium mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Discover the world through my lens. Street, City & Nature Photography.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          >
            <Link href="/photos" legacyBehavior>
              <a className="bg-[#3B82F6] text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-blue-700 transition-colors duration-300">
                Explore Gallery
              </a>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-4xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Featured Works
          </motion.h2>
          <PhotoGrid 
            photos={featuredPhotos}
            onPhotoClick={setSelectedPhoto}
          />
        </div>
      </section>

      {selectedPhoto && (
        <PhotoModal 
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}

      {/* Categories Section */}
      <section className="py-24 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            className="text-4xl font-bold text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Discover by Category
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={`/photos?category=${category.id}`} legacyBehavior>
                  <a className="group block relative h-64 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                    {categoryImages[category.id] ? (
                      <Image
                        src={categoryImages[category.id]}
                        alt={`A photo representing the ${category.name} category`}
                        layout="fill"
                        objectFit="cover"
                        className="group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-300 group-hover:scale-110 transition-transform duration-500"></div>
                    )}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-300"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <h3 className="text-2xl font-bold text-white tracking-wider">
                        {category.name}
                      </h3>
                    </div>
                  </a>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-8">
          <motion.div
            className="w-48 h-48 bg-gray-300 rounded-full flex-shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Placeholder for a professional photo */}
          </motion.div>
          <div>
            <motion.h2
              className="text-3xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              A Little About Me
            </motion.h2>
            <motion.p
              className="mb-4 text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              I&apos;m a passionate photographer based in the heart of the city, drawn to the fleeting moments of everyday life. My work aims to find the beauty in the mundane and the story in the silence of urban and natural landscapes.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link href="/about" legacyBehavior>
                <a className="text-[#3B82F6] font-semibold hover:underline">
                  More about me &rarr;
                </a>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1a202c] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; {new Date().getFullYear()} Urban Pixels. All Rights Reserved.</p>
          <div className="flex justify-center space-x-4 mt-4">
            <Link href="#" legacyBehavior><a className="hover:underline">Twitter</a></Link>
            <Link href="#" legacyBehavior><a className="hover:underline">Instagram</a></Link>
            <Link href="#" legacyBehavior><a className="hover:underline">Privacy Policy</a></Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
