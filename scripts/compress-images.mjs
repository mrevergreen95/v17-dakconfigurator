import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

const config = [
  { file: 'hero-bg.webp', maxWidth: 1400, quality: 72 },
  { file: 'og-image.webp', maxWidth: 1400, quality: 72 },
];

const specConfig = { maxWidth: 760, quality: 70 };

const publicDir = path.join(root, '..', 'public');

async function compress(file, maxWidth, quality) {
  const filePath = path.join(publicDir, file);
  const sharp = (await import('sharp')).default;
  const meta = await sharp(filePath).metadata();
  if ((meta.width ?? 0) <= maxWidth) {
    console.log(`compress-images: ${file} al ${meta.width}px — overslaan`);
    return;
  }
  const buffer = await sharp(filePath)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality })
    .toBuffer();
  await (await import('node:fs/promises')).writeFile(filePath, buffer);
  console.log(`compress-images: ${file} → ${maxWidth}px (q${quality})`);
}

try {
  for (const { file, maxWidth, quality } of config) {
    await compress(file, maxWidth, quality);
  }
  const files = await (await import('node:fs/promises')).readdir(publicDir);
  for (const file of files.filter((f) => /^(spec-|gallery-|blog-.*-hero)/.test(f) && f.endsWith('.webp'))) {
    await compress(file, specConfig.maxWidth, specConfig.quality);
  }
} catch (err) {
  if (err?.code === 'ERR_MODULE_NOT_FOUND' || err?.code === 'MODULE_NOT_FOUND') {
    console.log('compress-images: sharp niet geïnstalleerd — images worden overgeslagen.');
    process.exit(0);
  }
  console.warn('compress-images: waarschuwing —', err?.message ?? err);
  process.exit(0);
}
