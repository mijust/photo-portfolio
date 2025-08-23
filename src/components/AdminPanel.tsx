'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Upload, Settings, Users, BarChart3, Edit, Trash2, Eye, Search, Filter, Grid, List, Image as ImageIcon, Calendar, MapPin, Tag, Camera } from 'lucide-react'
import { Photo } from '@/types/photo'
import PhotoUploadModal from './PhotoUploadModal'
import PhotoEditModal from './PhotoEditModal'

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('photos')
  const [photos, setPhotos] = useState<Photo[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingPhoto, setEditingPhoto] = useState<Photo | null>(null)
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const fetchPhotos = useCallback(async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/photos')
      const data = await response.json()
      setPhotos(data)
    } catch (error) {
      console.error('Failed to fetch photos:', error)
      // Optionally, show an error message to the user
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPhotos()
  }, [fetchPhotos])

  const tabs = [
    { id: 'photos', label: 'Photos', icon: Upload },
    { id: 'categories', label: 'Categories', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  // Photo management functions
  const filteredPhotos = photos.filter(photo => {
    const matchesSearch = photo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         photo.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         photo.tags?.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || photo.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handlePhotoUpload = useCallback(async (newPhoto: Photo) => {
    // This will be handled by the modal, which will then refetch
    await fetchPhotos()
    setShowUploadModal(false)
  }, [fetchPhotos])

  const handlePhotoEdit = useCallback((photo: Photo) => {
    setEditingPhoto(photo)
    setShowEditModal(true)
  }, [])

  const handlePhotoUpdate = useCallback(async (updatedPhoto: Photo) => {
    await fetchPhotos()
    setShowEditModal(false)
    setEditingPhoto(null)
  }, [fetchPhotos])

  const handlePhotoDelete = useCallback(async (photoId: string) => {
    if (confirm('Are you sure you want to delete this photo?')) {
      try {
        await fetch(`/api/photos/${photoId}`, { method: 'DELETE' })
        await fetchPhotos()
        setSelectedPhotos(prev => prev.filter(id => id !== photoId))
      } catch (error) {
        console.error('Failed to delete photo:', error)
      }
    }
  }, [fetchPhotos])

  const handleBulkDelete = useCallback(async () => {
    if (confirm(`Are you sure you want to delete ${selectedPhotos.length} selected photos?`)) {
      try {
        await Promise.all(selectedPhotos.map(id => fetch(`/api/photos/${id}`, { method: 'DELETE' })))
        await fetchPhotos()
        setSelectedPhotos([])
      } catch (error) {
        console.error('Failed to delete photos:', error)
      }
    }
  }, [selectedPhotos, fetchPhotos])

  const togglePhotoSelection = useCallback((photoId: string) => {
    setSelectedPhotos(prev => 
      prev.includes(photoId) 
        ? prev.filter(id => id !== photoId)
        : [...prev, photoId]
    )
  }, [])

  const getCategoryStats = () => {
    const stats = photos.reduce((acc, photo) => {
      acc[photo.category] = (acc[photo.category] || 0) + 1
      return acc
    }, {} as Record<string, number>)
    
    return {
      total: photos.length,
      street: stats.street || 0,
      nature: stats.nature || 0,
      city: stats.city || 0,
      portrait: stats.portrait || 0,
      featured: photos.filter(p => p.featured).length
    }
  }

  const categoryStats = getCategoryStats()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your photo portfolio</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <motion.div
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <ImageIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Photos</p>
                <p className="text-2xl font-bold text-gray-900">{categoryStats.total}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <BarChart3 className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-gray-900">4</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Upload className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Featured</p>
                <p className="text-2xl font-bold text-gray-900">{categoryStats.featured}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Recent</p>
                <p className="text-2xl font-bold text-gray-900">{photos.filter(p => new Date(p.dateTaken) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="p-2 bg-indigo-100 rounded-lg">
                <Settings className="h-6 w-6 text-indigo-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Selected</p>
                <p className="text-2xl font-bold text-gray-900">{selectedPhotos.length}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'photos' && (
              <div className="space-y-6">
                {/* Photo Management Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">Photo Management</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {filteredPhotos.length} of {photos.length} photos
                      {selectedPhotos.length > 0 && ` • ${selectedPhotos.length} selected`}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3">
                    {selectedPhotos.length > 0 && (
                      <button
                        onClick={handleBulkDelete}
                        className="inline-flex items-center px-3 py-2 border border-red-300 text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Selected
                      </button>
                    )}
                    <button
                      onClick={() => setShowUploadModal(true)}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Upload Photo
                    </button>
                  </div>
                </div>

                {/* Filters and Search */}
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search photos by title, description, or tags..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Filter className="h-4 w-4 text-gray-400" />
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="all">All Categories</option>
                      <option value="street">Street</option>
                      <option value="nature">Nature</option>
                      <option value="city">City</option>
                      <option value="portrait">Portrait</option>
                    </select>
                  </div>
                  <div className="flex items-center space-x-2 border border-gray-300 rounded-md p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-1 rounded ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      <Grid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-1 rounded ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Photo Grid/List */}
                {filteredPhotos.length === 0 ? (
                  <div className="bg-gray-50 rounded-lg p-8 text-center">
                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">
                      {photos.length === 0 ? 'No photos uploaded' : 'No photos match your filters'}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {photos.length === 0 
                        ? 'Get started by uploading your first photo.' 
                        : 'Try adjusting your search or filter criteria.'
                      }
                    </p>
                    {photos.length === 0 && (
                      <div className="mt-6">
                        <button
                          onClick={() => setShowUploadModal(true)}
                          className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Upload Photo
                        </button>
                      </div>
                    )}
                  </div>
                ) : viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredPhotos.map((photo) => (
                      <motion.div
                        key={photo.id}
                        className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-200"
                        whileHover={{ y: -2 }}
                      >
                        <div className="relative">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            className="w-full h-48 object-cover"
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
                          <div className="absolute top-2 left-2">
                            <input
                              type="checkbox"
                              checked={selectedPhotos.includes(photo.id)}
                              onChange={() => togglePhotoSelection(photo.id)}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                          </div>
                          {photo.featured && (
                            <div className="absolute top-2 right-2">
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                Featured
                              </span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center opacity-0 hover:opacity-100">
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handlePhotoEdit(photo)}
                                className="p-2 bg-white text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handlePhotoDelete(photo.id)}
                                className="p-2 bg-white text-red-600 rounded-full hover:bg-red-50 transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="p-4">
                          <h4 className="font-medium text-gray-900 truncate">{photo.title}</h4>
                          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{photo.description}</p>
                          <div className="flex items-center justify-between mt-3">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              photo.category === 'street' ? 'bg-blue-100 text-blue-800' :
                              photo.category === 'nature' ? 'bg-green-100 text-green-800' :
                              photo.category === 'city' ? 'bg-purple-100 text-purple-800' :
                              'bg-pink-100 text-pink-800'
                            }`}>
                              {photo.category}
                            </span>
                            <div className="flex items-center space-x-4 text-xs text-gray-500">
                              {photo.location && (
                                <div className="flex items-center">
                                  <MapPin className="h-3 w-3 mr-1" />
                                  <span className="truncate max-w-20">{photo.location}</span>
                                </div>
                              )}
                              <div className="flex items-center">
                                <Calendar className="h-3 w-3 mr-1" />
                                <span>{new Date(photo.dateTaken).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>
                          {photo.tags && photo.tags.length > 0 && (
                            <div className="flex items-center mt-2">
                              <Tag className="h-3 w-3 text-gray-400 mr-1" />
                              <div className="flex flex-wrap gap-1">
                                {photo.tags.slice(0, 2).map((tag) => (
                                  <span key={tag} className="text-xs text-gray-500">#{tag}</span>
                                ))}
                                {photo.tags.length > 2 && (
                                  <span className="text-xs text-gray-400">+{photo.tags.length - 2}</span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                    <div className="min-w-full divide-y divide-gray-200">
                      <div className="bg-gray-50 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider grid grid-cols-12 gap-4">
                        <div className="col-span-1">
                          <input
                            type="checkbox"
                            checked={selectedPhotos.length === filteredPhotos.length && filteredPhotos.length > 0}
                            onChange={() => {
                              if (selectedPhotos.length === filteredPhotos.length) {
                                setSelectedPhotos([])
                              } else {
                                setSelectedPhotos(filteredPhotos.map(p => p.id))
                              }
                            }}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                        </div>
                        <div className="col-span-4">Photo</div>
                        <div className="col-span-2">Category</div>
                        <div className="col-span-2">Date</div>
                        <div className="col-span-2">Location</div>
                        <div className="col-span-1">Actions</div>
                      </div>
                      <div className="divide-y divide-gray-200">
                        {filteredPhotos.map((photo) => (
                          <div key={photo.id} className="px-6 py-4 grid grid-cols-12 gap-4 items-center hover:bg-gray-50">
                            <div className="col-span-1">
                              <input
                                type="checkbox"
                                checked={selectedPhotos.includes(photo.id)}
                                onChange={() => togglePhotoSelection(photo.id)}
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                            </div>
                            <div className="col-span-4 flex items-center">
                              <img
                                src={photo.src}
                                alt={photo.alt}
                                className="h-12 w-12 rounded-lg object-cover mr-4"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src = `data:image/svg+xml;base64,${btoa(`
                                    <svg width="48" height="48" xmlns="http://www.w3.org/2000/svg">
                                      <rect width="100%" height="100%" fill="#f3f4f6"/>
                                      <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af" font-family="Arial, sans-serif" font-size="10">IMG</text>
                                    </svg>
                                  `)}`
                                }}
                              />
                              <div>
                                <p className="text-sm font-medium text-gray-900 truncate">{photo.title}</p>
                                <p className="text-sm text-gray-500 truncate">{photo.description}</p>
                                {photo.featured && (
                                  <span className="inline-flex items-center px-1 py-0.5 rounded text-xs font-medium bg-yellow-100 text-yellow-800 mt-1">
                                    Featured
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="col-span-2">
                              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium capitalize ${
                                photo.category === 'street' ? 'bg-blue-100 text-blue-800' :
                                photo.category === 'nature' ? 'bg-green-100 text-green-800' :
                                photo.category === 'city' ? 'bg-purple-100 text-purple-800' :
                                'bg-pink-100 text-pink-800'
                              }`}>
                                {photo.category}
                              </span>
                            </div>
                            <div className="col-span-2 text-sm text-gray-900">
                              {new Date(photo.dateTaken).toLocaleDateString()}
                            </div>
                            <div className="col-span-2 text-sm text-gray-500 truncate">
                              {photo.location || '—'}
                            </div>
                            <div className="col-span-1">
                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => handlePhotoEdit(photo)}
                                  className="text-blue-600 hover:text-blue-900"
                                >
                                  <Edit className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handlePhotoDelete(photo.id)}
                                  className="text-red-600 hover:text-red-900"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'categories' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">Category Management</h3>
                  <p className="text-sm text-gray-500">Manage photo categories and view statistics</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { name: 'Street', key: 'street', count: categoryStats.street, color: 'blue', description: 'Urban photography and street scenes' },
                    { name: 'Nature', key: 'nature', count: categoryStats.nature, color: 'green', description: 'Landscapes and natural beauty' },
                    { name: 'City', key: 'city', count: categoryStats.city, color: 'purple', description: 'Architecture and cityscapes' },
                    { name: 'Portrait', key: 'portrait', count: categoryStats.portrait, color: 'pink', description: 'People and portrait photography' }
                  ].map((category) => (
                    <motion.div
                      key={category.key}
                      className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-all duration-200"
                      whileHover={{ y: -2 }}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-2 rounded-lg ${
                          category.color === 'blue' ? 'bg-blue-100' :
                          category.color === 'green' ? 'bg-green-100' :
                          category.color === 'purple' ? 'bg-purple-100' :
                          'bg-pink-100'
                        }`}>
                          <Camera className={`h-6 w-6 ${
                            category.color === 'blue' ? 'text-blue-600' :
                            category.color === 'green' ? 'text-green-600' :
                            category.color === 'purple' ? 'text-purple-600' :
                            'text-pink-600'
                          }`} />
                        </div>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          category.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                          category.color === 'green' ? 'bg-green-100 text-green-800' :
                          category.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                          'bg-pink-100 text-pink-800'
                        }`}>
                          {category.count} photos
                        </span>
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h4>
                      <p className="text-sm text-gray-500 mb-4">{category.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="text-2xl font-bold text-gray-900">{category.count}</div>
                        <button
                          onClick={() => {
                            setSelectedCategory(category.key)
                            setActiveTab('photos')
                          }}
                          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                        >
                          View Photos →
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Category Statistics */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Category Statistics</h4>
                  <div className="space-y-4">
                    {[
                      { name: 'Street', key: 'street', count: categoryStats.street, color: 'bg-blue-500' },
                      { name: 'Nature', key: 'nature', count: categoryStats.nature, color: 'bg-green-500' },
                      { name: 'City', key: 'city', count: categoryStats.city, color: 'bg-purple-500' },
                      { name: 'Portrait', key: 'portrait', count: categoryStats.portrait, color: 'bg-pink-500' }
                    ].map((category) => {
                      const percentage = categoryStats.total > 0 ? (category.count / categoryStats.total) * 100 : 0
                      return (
                        <div key={category.key} className="flex items-center space-x-4">
                          <div className="w-20 text-sm font-medium text-gray-900">{category.name}</div>
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${category.color} transition-all duration-300`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <div className="w-12 text-sm text-gray-500 text-right">{category.count}</div>
                          <div className="w-12 text-sm text-gray-400 text-right">{percentage.toFixed(0)}%</div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">User Management</h3>
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                  <Users className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">No users found</h3>
                  <p className="mt-1 text-sm text-gray-500">User management features coming soon.</p>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h3 className="text-lg font-medium text-gray-900">Settings</h3>
                <div className="bg-gray-50 rounded-lg p-8 text-center">
                  <Settings className="mx-auto h-12 w-12 text-gray-400" />
                  <h3 className="mt-2 text-sm font-medium text-gray-900">Settings</h3>
                  <p className="mt-1 text-sm text-gray-500">Configuration options coming soon.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Photo Upload Modal */}
      {showUploadModal && (
        <PhotoUploadModal
          onClose={() => setShowUploadModal(false)}
          onUpload={handlePhotoUpload}
        />
      )}

      {/* Photo Edit Modal */}
      {showEditModal && editingPhoto && (
        <PhotoEditModal
          photo={editingPhoto}
          onClose={() => {
            setShowEditModal(false)
            setEditingPhoto(null)
          }}
          onUpdate={handlePhotoUpdate}
        />
      )}
    </div>
  )
}
