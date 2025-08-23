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
