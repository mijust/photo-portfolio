import { NextResponse } from 'next/server'
import { photos } from '@/data/photos'
import fs from 'fs/promises'
import path from 'path'
import { Photo } from '@/types/photo'

export async function GET() {
  // We can't just return photos because it's cached.
  const filePath = path.join(process.cwd(), 'src', 'data', 'photos.ts')
  const fileContent = await fs.readFile(filePath, 'utf-8')
  const match = fileContent.match(/export const photos: Photo\[\] = (\[[\s\S]*?\])/)
  if (match) {
    // eslint-disable-next-line no-eval
    const photos = eval(match[1])
    return NextResponse.json(photos)
  }
  return NextResponse.json([])
}

export async function POST(request: Request) {
  const updatedPhoto: Photo = await request.json()

  const filePath = path.join(process.cwd(), 'src', 'data', 'photos.ts')
  const fileContent = await fs.readFile(filePath, 'utf-8')

  const match = fileContent.match(/export const photos: Photo\[\] = (\[[\s\S]*?\])/)
  if (!match) {
    return NextResponse.json({ error: 'Could not find photos array in photos.ts' }, { status: 500 })
  }

  // This is a bit dangerous, but it's the easiest way to parse the array
  // eslint-disable-next-line no-eval
  const currentPhotos: Photo[] = eval(match[1])

  const photoIndex = currentPhotos.findIndex((p) => p.id === updatedPhoto.id)

  if (photoIndex === -1) {
    // Add new photo
    currentPhotos.push(updatedPhoto)
  } else {
    // Update existing photo
    currentPhotos[photoIndex] = updatedPhoto
  }

  const newPhotosArrayString = JSON.stringify(currentPhotos, null, 2)
  const newFileContent = fileContent.replace(
    /export const photos: Photo\[\] = \[[\s\S]*?\]/,
    `export const photos: Photo[] = ${newPhotosArrayString}`
  )

  await fs.writeFile(filePath, newFileContent, 'utf-8')

  return NextResponse.json(updatedPhoto)
}
