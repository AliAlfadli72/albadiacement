// convert-webp.mjs — converts all PNGs in /public to WebP
import sharp from 'sharp';
import { readdirSync, statSync } from 'fs';
import { join, parse } from 'path';

const publicDir = './public';
const files = readdirSync(publicDir);

for (const file of files) {
  const fullPath = join(publicDir, file);
  const { name, ext } = parse(file);

  if (ext.toLowerCase() !== '.png') continue;
  // Skip logo — keep original for quality
  if (name === 'logo') continue;

  const outPath = join(publicDir, `${name}.webp`);
  try {
    await sharp(fullPath)
      .webp({ quality: 78, effort: 5 })
      .toFile(outPath);
    const before = statSync(fullPath).size;
    const after  = statSync(outPath).size;
    const saved  = Math.round((1 - after / before) * 100);
    console.log(`✅ ${file} → ${name}.webp  (saved ${saved}%)`);
  } catch (e) {
    console.error(`❌ ${file}: ${e.message}`);
  }
}
console.log('\nDone!');
