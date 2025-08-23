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
