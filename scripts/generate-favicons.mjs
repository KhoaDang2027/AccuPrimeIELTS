import sharp from 'sharp'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const publicDir = join(__dirname, '..', 'public')
const src = join(publicDir, 'acuprime.png')

/** @param {number} size */
async function writeIcon(filename, size) {
  await sharp(src)
    .ensureAlpha()
    .flatten({ background: '#ffffff' })
    // Bỏ viền trắng quanh logo (file gốc có margin lớn → favicon bị “bé giữa ô”)
    .trim({ threshold: 12 })
    .resize(size, size, {
      fit: 'cover',
      position: 'centre',
    })
    .sharpen({ sigma: 0.55, m1: 1, m2: 0.12 })
    .png({ compressionLevel: 9 })
    .toFile(join(publicDir, filename))
  console.log('wrote', filename)
}

await writeIcon('favicon-32x32.png', 32)
await writeIcon('favicon-48x48.png', 48)
await writeIcon('apple-touch-icon.png', 180)
