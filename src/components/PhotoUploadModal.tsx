'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Upload, Camera, MapPin, Calendar, Tag, FileText, Image as ImageIcon } from 'lucide-react'
import { Photo } from '@/types/photo'

interface PhotoUploadModalProps {
  onClose: () => void
  onUpload: (photo: Photo) => void
}

interface PhotoData {
  title: string
  description: string
  category: 'street' | 'city' | 'nature' | 'portrait'
  location: string
  dateTaken: string
  tags: string[]
  featured: boolean
}

interface FileWithPreview extends File {
  preview?: string
}

export default function PhotoUploadModal({ onClose, onUpload }: PhotoUploadModalProps) {
  const [dragActive, setDragActive] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<FileWithPreview[]>([])
  const [currentFileIndex, setCurrentFileIndex] = useState(0)
  const [photoData, setPhotoData] = useState<PhotoData>({
    title: '',
    description: '',
    category: 'street',
    location: '',
    dateTaken: new Date().toISOString().split('T')[0],
    tags: [],
    featured: false
  })
  const [tagInput, setTagInput] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const currentFile = selectedFiles[currentFileIndex]

  // Handle drag events
  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type.startsWith('image/')
    ) as FileWithPreview[]
    
    if (files.length > 0) {
      handleFileSelect(files)
    }
  }, [])

  const handleFileSelect = useCallback(async (files: FileWithPreview[]) => {
    const filesWithPreviews = await Promise.all(
      files.map(async (file) => {
        const preview = await createImagePreview(file)
        const exifData = await extractExifData(file)
        
        // Auto-fill data from EXIF if available
        if (selectedFiles.length === 0) {
          setPhotoData(prev => ({
            ...prev,
            title: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
            dateTaken: exifData.dateTaken || prev.dateTaken,
            location: exifData.location || prev.location
          }))
        }
        
        return { ...file, preview }
      })
    )
    
    setSelectedFiles(filesWithPreviews)
    setCurrentFileIndex(0)
  }, [selectedFiles.length])

  const createImagePreview = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = (e) => resolve(e.target?.result as string)
      reader.readAsDataURL(file)
    })
  }

  const extractExifData = async (file: File): Promise<{
    dateTaken?: string
    location?: string
    camera?: string
    lens?: string
    settings?: any
  }> => {
    // Simple EXIF extraction (in a real app, you'd use a library like exif-js)
    return new Promise((resolve) => {
      // Mock EXIF data extraction
      setTimeout(() => {
        resolve({
          dateTaken: photoData.dateTaken,
          camera: 'Unknown Camera',
          settings: {
            aperture: 'f/2.8',
            shutterSpeed: '1/125',
            iso: '400',
            focalLength: '35mm'
          }
        })
      }, 100)
    })
  }

  const handleInputChange = (field: keyof PhotoData, value: any) => {
    setPhotoData(prev => ({ ...prev, [field]: value }))
  }

  const addTag = () => {
    if (tagInput.trim() && !photoData.tags.includes(tagInput.trim())) {
      setPhotoData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }))
      setTagInput('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setPhotoData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleUpload = async () => {
    if (!currentFile) return

    setIsProcessing(true)
    setUploadProgress(0)

    try {
      // Step 1: Upload the file
      const formData = new FormData()
      formData.append('file', currentFile)
      formData.append('category', photoData.category)

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!uploadResponse.ok) {
        throw new Error('File upload failed')
      }

      const uploadResult = await uploadResponse.json()
      setUploadProgress(50)

      // Step 2: Create the photo metadata
      const newPhoto: Omit<Photo, 'id'> & { id?: string } = {
        id: Date.now().toString(),
        title: photoData.title,
        src: uploadResult.path,
        alt: photoData.description || photoData.title,
        category: photoData.category,
        location: photoData.location || undefined,
        dateTaken: photoData.dateTaken,
        description: photoData.description || undefined,
        tags: photoData.tags,
        featured: photoData.featured,
        exif: {
          camera: 'Sony A7IV', // This would be extracted in a real app
          lens: '35mm f/1.8',
          focalLength: '35mm',
          aperture: '2.8',
          shutterSpeed: '1/125',
          iso: '400'
        }
      }

      const createResponse = await fetch('/api/photos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newPhoto),
      })

      if (!createResponse.ok) {
        throw new Error('Failed to create photo metadata')
      }
      
      const createdPhoto = await createResponse.json()
      setUploadProgress(100)

      await new Promise(resolve => setTimeout(resolve, 500))

      onUpload(createdPhoto)
      
      // If multiple files, move to next file
      if (currentFileIndex < selectedFiles.length - 1) {
        setCurrentFileIndex(prev => prev + 1)
        setIsProcessing(false)
        setUploadProgress(0)
        // Reset form for next file
        setPhotoData({
          title: '',
          description: '',
          category: 'street',
          location: photoData.location, // Keep location
          dateTaken: photoData.dateTaken, // Keep date
          tags: [],
          featured: false
        })
      } else {
        onClose()
      }
    } catch (error) {
      console.error('Upload failed:', error)
      // Optionally, show an error message to the user
      setIsProcessing(false)
      setUploadProgress(0)
    }
  }

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index)
    setSelectedFiles(newFiles)
    if (currentFileIndex >= newFiles.length) {
      setCurrentFileIndex(Math.max(0, newFiles.length - 1))
    }
    if (newFiles.length === 0) {
      onClose()
    }
  }

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isProcessing) {
        onClose()
      }
    }
    
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isProcessing, onClose])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={!isProcessing ? onClose : undefined} />

          <motion.div
            className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">
                    {selectedFiles.length === 0 ? 'Upload Photos' : `Upload Photo ${currentFileIndex + 1} of ${selectedFiles.length}`}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {selectedFiles.length === 0 
                      ? 'Drag and drop your photos or click to browse'
                      : 'Fill in the details for this photo'
                    }
                  </p>
                </div>
                <button
                  onClick={!isProcessing ? onClose : undefined}
                  disabled={isProcessing}
                  className="text-gray-400 hover:text-gray-600 disabled:cursor-not-allowed"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {selectedFiles.length === 0 ? (
                // File Drop Zone
                <div
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                    dragActive ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <div className="text-lg font-medium text-gray-900 mb-2">
                    Drop your photos here
                  </div>
                  <div className="text-sm text-gray-600 mb-6">
                    or click to browse your files
                  </div>
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <span className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                      <ImageIcon className="h-4 w-4 mr-2" />
                      Choose Photos
                    </span>
                    <input
                      ref={fileInputRef}
                      id="file-upload"
                      name="file-upload"
                      type="file"
                      className="sr-only"
                      multiple
                      accept="image/*"
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []) as FileWithPreview[]
                        if (files.length > 0) {
                          handleFileSelect(files)
                        }
                      }}
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-4">
                    Supports JPG, PNG, WebP up to 10MB each
                  </p>
                </div>
              ) : (
                // Photo Details Form
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Image Preview */}
                  <div className="space-y-4">
                    <div className="relative">
                      <img
                        src={currentFile.preview}
                        alt="Preview"
                        className="w-full h-64 object-cover rounded-lg border border-gray-200"
                      />
                      <button
                        onClick={() => removeFile(currentFileIndex)}
                        disabled={isProcessing}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 disabled:opacity-50"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    
                    {/* File Queue */}
                    {selectedFiles.length > 1 && (
                      <div className="flex space-x-2 overflow-x-auto pb-2">
                        {selectedFiles.map((file, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentFileIndex(index)}
                            disabled={isProcessing}
                            className={`flex-shrink-0 relative ${
                              index === currentFileIndex 
                                ? 'ring-2 ring-blue-500' 
                                : 'opacity-70 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={file.preview}
                              alt={`Preview ${index + 1}`}
                              className="w-16 h-16 object-cover rounded-md"
                            />
                            {index === currentFileIndex && (
                              <div className="absolute inset-0 bg-blue-500 bg-opacity-20 rounded-md" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Upload Progress */}
                    {isProcessing && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Uploading...</span>
                          <span className="text-gray-900 font-medium">{uploadProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            className="bg-blue-600 h-2 rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${uploadProgress}%` }}
                            transition={{ duration: 0.3 }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-6">
                    {/* Title */}
                    <div>
                      <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                        Title *
                      </label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          id="title"
                          value={photoData.title}
                          onChange={(e) => handleInputChange('title', e.target.value)}
                          disabled={isProcessing}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                          placeholder="Enter photo title"
                          required
                        />
                      </div>
                    </div>

                    {/* Description */}
                    <div>
                      <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                        Description
                      </label>
                      <textarea
                        id="description"
                        rows={3}
                        value={photoData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        disabled={isProcessing}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                        placeholder="Enter photo description"
                      />
                    </div>

                    {/* Category and Date */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                          Category
                        </label>
                        <select
                          id="category"
                          value={photoData.category}
                          onChange={(e) => handleInputChange('category', e.target.value)}
                          disabled={isProcessing}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                        >
                          <option value="street">Street</option>
                          <option value="city">City</option>
                          <option value="nature">Nature</option>
                          <option value="portrait">Portrait</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="dateTaken" className="block text-sm font-medium text-gray-700 mb-2">
                          Date Taken
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                          <input
                            type="date"
                            id="dateTaken"
                            value={photoData.dateTaken}
                            onChange={(e) => handleInputChange('dateTaken', e.target.value)}
                            disabled={isProcessing}
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Location */}
                    <div>
                      <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                        Location
                      </label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          id="location"
                          value={photoData.location}
                          onChange={(e) => handleInputChange('location', e.target.value)}
                          disabled={isProcessing}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                          placeholder="Enter location"
                        />
                      </div>
                    </div>

                    {/* Tags */}
                    <div>
                      <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
                        Tags
                      </label>
                      <div className="space-y-2">
                        <div className="flex space-x-2">
                          <div className="relative flex-1">
                            <Tag className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                            <input
                              type="text"
                              value={tagInput}
                              onChange={(e) => setTagInput(e.target.value)}
                              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                              disabled={isProcessing}
                              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                              placeholder="Add a tag and press Enter"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={addTag}
                            disabled={isProcessing}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                          >
                            Add
                          </button>
                        </div>
                        {photoData.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {photoData.tags.map((tag) => (
                              <span
                                key={tag}
                                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                              >
                                {tag}
                                <button
                                  type="button"
                                  onClick={() => removeTag(tag)}
                                  disabled={isProcessing}
                                  className="ml-1.5 text-blue-600 hover:text-blue-800 disabled:opacity-50"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Featured */}
                    <div className="flex items-center">
                      <input
                        id="featured"
                        type="checkbox"
                        checked={photoData.featured}
                        onChange={(e) => handleInputChange('featured', e.target.checked)}
                        disabled={isProcessing}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded disabled:opacity-50"
                      />
                      <label htmlFor="featured" className="ml-2 block text-sm text-gray-900">
                        Mark as featured photo
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {selectedFiles.length > 0 && (
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  onClick={handleUpload}
                  disabled={!photoData.title.trim() || isProcessing}
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      {selectedFiles.length > 1 && currentFileIndex < selectedFiles.length - 1
                        ? 'Upload & Next'
                        : 'Upload Photo'
                      }
                    </>
                  )}
                </button>
                <button
                  onClick={onClose}
                  disabled={isProcessing}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
