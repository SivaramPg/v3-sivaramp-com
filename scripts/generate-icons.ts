// Generates every favicon / app icon in /public from src/assets/avatar.webp.
// Run with: bun scripts/generate-icons.ts
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const PUBLIC = join(ROOT, 'public')
const BRAND = '#d3c8ff' // accent-200, behind icons that must be opaque
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 }

// Drop the transparent margin so the face fills small sizes.
const face = await sharp(join(ROOT, 'src/assets/avatar.webp'))
  .trim({ background: CLEAR, threshold: 40 })
  .png()
  .toBuffer()

async function icon(size: number, scale = 1, background?: string) {
  const inner = Math.round(size * scale)
  const resized = await sharp(face)
    .resize(inner, inner, { fit: 'contain', background: CLEAR })
    .png()
    .toBuffer()
  const canvas = sharp({
    create: { width: size, height: size, channels: 4, background: background ?? CLEAR },
  }).composite([{ input: resized, gravity: 'centre' }])
  if (background) canvas.removeAlpha()
  return canvas.png({ compressionLevel: 9 }).toBuffer()
}

// ICO container with PNG-encoded entries.
function ico(images: { size: number; png: Buffer }[]) {
  const header = Buffer.alloc(6 + images.length * 16)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, png }, i) => {
    const entry = 6 + i * 16
    header.writeUInt8(size, entry)
    header.writeUInt8(size, entry + 1)
    header.writeUInt16LE(1, entry + 4)
    header.writeUInt16LE(32, entry + 6)
    header.writeUInt32LE(png.length, entry + 8)
    header.writeUInt32LE(offset, entry + 12)
    offset += png.length
  })
  return Buffer.concat([header, ...images.map(({ png }) => png)])
}

const outputs: Record<string, Buffer> = {
  'favicon.ico': ico(
    await Promise.all([16, 32, 48].map(async (size) => ({ size, png: await icon(size) }))),
  ),
  'favicon-96x96.png': await icon(96),
  'apple-touch-icon.png': await icon(180, 0.82, BRAND),
  'icon-192.png': await icon(192),
  'icon-512.png': await icon(512),
  // Maskable: keep the whole face inside the central 80% safe circle.
  'icon-maskable-512.png': await icon(512, 0.7, BRAND),
}

for (const [name, data] of Object.entries(outputs)) {
  writeFileSync(join(PUBLIC, name), data)
  console.log(`${name} (${(data.length / 1024).toFixed(1)} kB)`)
}
