import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const logoPath = path.join(__dirname, '../public/brand-logo.png')

const candidates = [
  'C:\\Users\\Ramesh\\.cursor\\projects\\e-school-website\\assets\\image-e36c9530-705b-44eb-8d33-022a0c113966.png',
  'C:\\Users\\Ramesh\\.cursor\\projects\\e-school-website\\assets\\image-1953f994-b933-4fdf-86e0-992aa54cf403.png',
]

const input = candidates.find((p) => fs.existsSync(p))
if (!input) throw new Error('Logo source not found')

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true })

const w = info.width
const h = info.height

for (let i = 0; i < data.length; i += 4) {
  const r = data[i]
  const g = data[i + 1]
  const b = data[i + 2]
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)

  // Black / near-black matte outside the circle
  if (max <= 48) {
    data[i + 3] = 0
    continue
  }

  // Cream or white page border
  if (r > 235 && g > 225 && b > 210 && max - min < 40) {
    data[i + 3] = 0
    continue
  }
}

// Crop to visible logo with small padding
let minX = w,
  minY = h,
  maxX = 0,
  maxY = 0
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4
    if (data[i + 3] > 0) {
      minX = Math.min(minX, x)
      minY = Math.min(minY, y)
      maxX = Math.max(maxX, x)
      maxY = Math.max(maxY, y)
    }
  }
}

const pad = 2
const left = Math.max(0, minX - pad)
const top = Math.max(0, minY - pad)
const width = Math.min(w - left, maxX - minX + 1 + pad * 2)
const height = Math.min(h - top, maxY - minY + 1 + pad * 2)

await sharp(Buffer.from(data), {
  raw: { width: w, height: h, channels: 4 },
})
  .extract({ left, top, width, height })
  .png()
  .toFile(logoPath)

const meta = await sharp(logoPath).metadata()
console.log('Logo:', logoPath, `${meta.width}x${meta.height}`)