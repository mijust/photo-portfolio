import { NextResponse } from 'next/server'
import { photos } from '@/data/photos'
import fs from 'fs/promises'
import path from 'path'
import { Photo } from '@/types/photo'

async function getPhotosFromFile(): Promise<Photo[]> {
  const filePath = path.join(process.cwd(), 'src', 'data', 'photos.ts')
  const fileContent = await fs.readFile(filePath, 'utf-8')
  const match = fileContent.match(/export const photos: Photo\[\] = (\[[\s\S]*?\])/)
  if (match) {
    // eslint-disable-next-line no-eval
    return eval(match[1])
  }
  return []
}

async function writePhotosToFile(photos: Photo[]) {
  const filePath = path.join(process.cwd(), 'src', 'data', 'photos.ts')
  const fileContent = await fs.readFile(filePath, 'utf-8')
  const newPhotosArrayString = JSON.stringify(photos, null, 2)
  const newFileContent = fileContent.replace(
    /export const photos: Photo\[\] = \[[\s\S]*?\]/,
    `export const photos: Photo[] = ${newPhotosArrayString}`
  )
  await fs.writeFile(filePath, newFileContent, 'utf-8')
}

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const photos = await getPhotosFromFile()
  const photo = photos.find((p) => p.id === params.id)
  if (photo) {
    return NextResponse.json(photo)
  }
  return NextResponse.json({ error: 'Photo not found' }, { status: 404 })
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const updatedPhoto: Photo = await request.json()
  const photos = await getPhotosFromFile()

  const photoIndex = photos.findIndex((p) => p.id === params.id)

  if (photoIndex === -1) {
    return NextResponse.json({ error: 'Photo not found' }, { status: 404 })
  }

  photos[photoIndex] = { ...photos[photoIndex], ...updatedPhoto }

  await writePhotosToFile(photos)

  return NextResponse.json(photos[photoIndex])
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  let photos = await getPhotosFromFile()
  const photoExists = photos.some((p) => p.id === params.id)

  if (!photoExists) {
    return NextResponse.json({ error: 'Photo not found' }, { status: 404 })
  }

  photos = photos.filter((p) => p.id !== params.id)

  await writePhotosToFile(photos)

  return NextResponse.json({ message: 'Photo deleted' })
}
