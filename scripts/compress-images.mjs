import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));

const config = [
  { file: 'hero-bg.webp', maxWidth: 1400, quality: 72 },
  { file: 'og-image.webp', maxWidth: 1400, quality: 72 },
];

const specConfig = { maxWidth: 760, quality: 70 };

const publicDir = path.join(root, '..', 'public');

const REQUIRED_WEBPS = [
  'hero-bg.webp', 'og-image.webp',
  'configurator/dk-bg-rood.webp', 'configurator/dk-bg-antraciet.webp',
  'configurator/dak-bg-plat.webp', 'configurator/dak-bg-schuin.webp',
  'spec-cv.webp', 'spec-leidingen.webp', 'spec-lekkages.webp',
  'spec-riolering.webp', 'spec-sanitair.webp', 'spec-vloerverwarming.webp',
  'gallery-1.webp', 'gallery-2.webp', 'gallery-3.webp',
  'gallery-4.webp', 'gallery-5.webp', 'gallery-6.webp',
  'blog-cv-onderhoud-hero.webp', 'blog-lekkage-opsporen-hero.webp', 'blog-verstoppingen-voorkomen-hero.webp',
];
const RAW_BASE = 'https://raw.githubusercontent.com/mrevergreen95/v17-dakconfigurator/main/public/';

async function healCorruptedWebps() {
  const fs = await import('node:fs/promises');
  await fs.mkdir(path.join(publicDir, 'configurator'), { recursive: true });
  for (const rel of REQUIRED_WEBPS) {
    const fp = path.join(publicDir, rel);
    let ok = false;
    try {
      const buf = await fs.readFile(fp);
      ok = buf.length > 500
        && buf.subarray(0, 4).toString('ascii') === 'RIFF'
        && buf.subarray(8, 12).toString('ascii') === 'WEBP'
        && buf.readUInt32LE(4) + 8 === buf.length;
    } catch { ok = false; }
    if (!ok) {
      const res = await fetch(RAW_BASE + rel);
      if (res.ok) {
        await fs.writeFile(fp, Buffer.from(await res.arrayBuffer()));
        console.log(`restore-images: hersteld ${rel}`);
      }
    }
  }
}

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
  await healCorruptedWebps();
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
