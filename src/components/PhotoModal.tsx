'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { X, MapPin, Camera, Calendar } from 'lucide-react'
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
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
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
