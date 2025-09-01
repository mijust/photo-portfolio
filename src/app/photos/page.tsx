'use client'

import { useState, useEffect } from 'react'
import Navigation from '@/components/Navigation'
import PhotoGrid from '@/components/PhotoGrid'
import PhotoModal from '@/components/PhotoModal'
import { Photo } from '@/types/photo'
import { photos as initialPhotos } from '@/data/photos'

export default function GalleryPage() {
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
        pageType="gallery"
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
