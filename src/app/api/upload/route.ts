import { NextResponse } from 'next/server'
import { writeFile } from 'fs/promises'
import path from 'path'

export async function POST(request: Request) {
  const data = await request.formData()
  const file: File | null = data.get('file') as unknown as File
  const category: string | null = data.get('category') as string | null

  if (!file || !category) {
    return NextResponse.json({ success: false, error: 'No file or category provided' })
  }

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const relativePath = path.join('photos', category, file.name)
  const fullPath = path.join(process.cwd(), 'public', relativePath)

  // Ensure the directory exists
  await require('fs/promises').mkdir(path.dirname(fullPath), { recursive: true });

  await writeFile(fullPath, buffer)
  console.log(`open ${fullPath} to see the uploaded file`)

  return NextResponse.json({ success: true, path: `/${relativePath}` })
}
