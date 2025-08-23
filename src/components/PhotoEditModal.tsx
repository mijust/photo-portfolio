'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Save, Camera, MapPin, Calendar, Tag, FileText } from 'lucide-react'
import { Photo } from '@/types/photo'

interface PhotoEditModalProps {
  photo: Photo
  onClose: () => void
  onUpdate: (photo: Photo) => void
}

export default function PhotoEditModal({ photo, onClose, onUpdate }: PhotoEditModalProps) {
  const [formData, setFormData] = useState({
    title: photo.title,
    description: photo.description || '',
    category: photo.category,
    location: photo.location || '',
    dateTaken: photo.dateTaken,
    tags: photo.tags || [],
    featured: photo.featured || false
  })
  const [tagInput, setTagInput] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }))
      setTagInput('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    
    try {
      const updatedPhoto: Photo = {
        ...photo,
        title: formData.title,
        description: formData.description || undefined,
        category: formData.category,
        location: formData.location || undefined,
        dateTaken: formData.dateTaken,
        tags: formData.tags,
        featured: formData.featured
      }

      const response = await fetch(`/api/photos/${photo.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedPhoto),
      })

      if (!response.ok) {
        throw new Error('Failed to save photo')
      }
      
      const savedPhoto = await response.json()
      onUpdate(savedPhoto)
    } catch (error) {
      console.error('Save failed:', error)
      // Optionally, show an error message to the user
    } finally {
      setIsSaving(false)
    }
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && !isSaving) {
      onClose()
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 's') {
      e.preventDefault()
      handleSave()
    }
  }

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isSaving])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 overflow-y-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={!isSaving ? onClose : undefined} />

          <motion.div
            className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">Edit Photo</h3>
                  <p className="text-sm text-gray-500 mt-1">
                    Update photo details and metadata
                  </p>
                </div>
                <button
                  onClick={!isSaving ? onClose : undefined}
                  disabled={isSaving}
                  className="text-gray-400 hover:text-gray-600 disabled:cursor-not-allowed"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Image Preview */}
                <div className="space-y-4">
                  <div className="relative">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-64 object-cover rounded-lg border border-gray-200"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `data:image/svg+xml;base64,${btoa(`
                          <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100%" height="100%" fill="#f3f4f6"/>
                            <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af" font-family="Arial, sans-serif" font-size="16">
                              ${photo.title}
                            </text>
                          </svg>
                        `)}`
                      }}
                    />
                    {formData.featured && (
                      <div className="absolute top-2 right-2">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          Featured
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* EXIF Data Display */}
                  {photo.exif && (
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-3">Camera Information</h4>
                      <div className="grid grid-cols-2 gap-3 text-xs">
                        {photo.exif.camera && (
                          <div>
                            <span className="text-gray-500">Camera:</span>
                            <p className="font-medium text-gray-900">{photo.exif.camera}</p>
                          </div>
                        )}
                        {photo.exif.lens && (
                          <div>
                            <span className="text-gray-500">Lens:</span>
                            <p className="font-medium text-gray-900">{photo.exif.lens}</p>
                          </div>
                        )}
                        {photo.exif.aperture && (
                          <div>
                            <span className="text-gray-500">Aperture:</span>
                            <p className="font-medium text-gray-900">f/{photo.exif.aperture}</p>
                          </div>
                        )}
                        {photo.exif.shutterSpeed && (
                          <div>
                            <span className="text-gray-500">Shutter:</span>
                            <p className="font-medium text-gray-900">{photo.exif.shutterSpeed}s</p>
                          </div>
                        )}
                        {photo.exif.iso && (
                          <div>
                            <span className="text-gray-500">ISO:</span>
                            <p className="font-medium text-gray-900">{photo.exif.iso}</p>
                          </div>
                        )}
                        {photo.exif.focalLength && (
                          <div>
                            <span className="text-gray-500">Focal Length:</span>
                            <p className="font-medium text-gray-900">{photo.exif.focalLength}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Edit Form */}
                <div className="space-y-6">
                  {/* Title */}
                  <div>
                    <label htmlFor="edit-title" className="block text-sm font-medium text-gray-700 mb-2">
                      Title *
                    </label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        id="edit-title"
                        value={formData.title}
                        onChange={(e) => handleInputChange('title', e.target.value)}
                        disabled={isSaving}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                        placeholder="Enter photo title"
                        required
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label htmlFor="edit-description" className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      id="edit-description"
                      rows={3}
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      disabled={isSaving}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                      placeholder="Enter photo description"
                    />
                  </div>

                  {/* Category and Date */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="edit-category" className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        id="edit-category"
                        value={formData.category}
                        onChange={(e) => handleInputChange('category', e.target.value)}
                        disabled={isSaving}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                      >
                        <option value="street">Street</option>
                        <option value="city">City</option>
                        <option value="nature">Nature</option>
                        <option value="portrait">Portrait</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="edit-dateTaken" className="block text-sm font-medium text-gray-700 mb-2">
                        Date Taken
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                        <input
                          type="date"
                          id="edit-dateTaken"
                          value={formData.dateTaken}
                          onChange={(e) => handleInputChange('dateTaken', e.target.value)}
                          disabled={isSaving}
                          className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Location */}
                  <div>
                    <label htmlFor="edit-location" className="block text-sm font-medium text-gray-700 mb-2">
                      Location
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        id="edit-location"
                        value={formData.location}
                        onChange={(e) => handleInputChange('location', e.target.value)}
                        disabled={isSaving}
                        className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                        placeholder="Enter location"
                      />
                    </div>
                  </div>

                  {/* Tags */}
                  <div>
                    <label htmlFor="edit-tags" className="block text-sm font-medium text-gray-700 mb-2">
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
                            disabled={isSaving}
                            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-50"
                            placeholder="Add a tag and press Enter"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={addTag}
                          disabled={isSaving}
                          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                        >
                          Add
                        </button>
                      </div>
                      {formData.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {formData.tags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {tag}
                              <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                disabled={isSaving}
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
                      id="edit-featured"
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => handleInputChange('featured', e.target.checked)}
                      disabled={isSaving}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded disabled:opacity-50"
                    />
                    <label htmlFor="edit-featured" className="ml-2 block text-sm text-gray-900">
                      Mark as featured photo
                    </label>
                  </div>

                  {/* Save Instructions */}
                  <div className="bg-blue-50 rounded-lg p-3">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-blue-700">
                          Press <kbd className="px-1 py-0.5 text-xs font-semibold text-blue-700 bg-blue-200 border border-blue-300 rounded">Cmd+S</kbd> or <kbd className="px-1 py-0.5 text-xs font-semibold text-blue-700 bg-blue-200 border border-blue-300 rounded">Ctrl+S</kbd> to save quickly
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                onClick={handleSave}
                disabled={!formData.title.trim() || isSaving}
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSaving ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save Changes
                  </>
                )}
              </button>
              <button
                onClick={onClose}
                disabled={isSaving}
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
