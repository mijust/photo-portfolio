'use client'

import { useState } from 'react'
import { Upload } from 'lucide-react'
import PhotoUploadModal from './PhotoUploadModal'
import { Photo } from '@/types/photo'

interface PhotoUploadProps {
  onUpload?: (photo: Photo) => void
}

export default function PhotoUpload({ onUpload }: PhotoUploadProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleUpload = (photo: Photo) => {
    onUpload?.(photo)
    setIsOpen(false)
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
      >
        <Upload className="h-5 w-5 mr-2" />
        Upload Photo
      </button>

      {isOpen && (
        <PhotoUploadModal
          onClose={() => setIsOpen(false)}
          onUpload={handleUpload}
        />
      )}
    </>
  )
}
