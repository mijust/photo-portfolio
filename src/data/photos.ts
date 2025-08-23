import { Photo } from '../types/photo'

export const photos: Photo[] = [
  {
    "id": "1",
    "title": "Fraport Bridge",
    "src": "/photos/street/Fraport_Bridge_2.jpg",
    "alt": "Modern bridge architecture at Frankfurt Airport",
    "category": "street",
    "location": "Frankfurt Airport, Germany",
    "dateTaken": "2024-01-15",
    "exif": {
      "camera": "Sony A7IV",
      "lens": "35mm f/1.8",
      "focalLength": "35mm",
      "aperture": "2.8",
      "shutterSpeed": "1/125",
      "iso": "400"
    },
    "description": "A striking view of the modern bridge architecture at Frankfurt Airport, showcasing contemporary urban design.",
    "tags": ["urban", "bridge", "airport", "architecture", "modern"],
    "featured": true
  }
]

export const categories = [
  {
    "id": "street",
    "name": "Street Photography",
    "description": "Capturing life in urban environments",
    "photoCount": 1
  },
  {
    "id": "nature",
    "name": "Nature & Landscape",
    "description": "Beautiful natural scenes and landscapes",
    "photoCount": 0
  },
  {
    "id": "city",
    "name": "City & Architecture",
    "description": "Urban architecture and cityscapes",
    "photoCount": 0
  },
  {
    "id": "portrait",
    "name": "Portrait Photography",
    "description": "People and portraits",
    "photoCount": 0
  }
]
