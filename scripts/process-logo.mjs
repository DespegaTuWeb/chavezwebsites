import sharp from 'sharp';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const inputPng = path.join(__dirname, '../public/nuevologo.png');
const publicDir = path.join(__dirname, '../public');

async function processLogo() {
  console.log('🖼️ Processing new logo assets...');

  // 1. High-Res PNG Logo (512x512, transparent background, compressed)
  await sharp(inputPng)
    .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ quality: 90, compressionLevel: 9 })
    .toFile(path.join(publicDir, 'logo.png'));
  console.log('✅ Created public/logo.png (512x512)');

  // 2. High-Res WebP Logo
  await sharp(inputPng)
    .resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 90 })
    .toFile(path.join(publicDir, 'logo.webp'));
  console.log('✅ Created public/logo.webp (512x512)');

  // 3. Navbar Logo (256x256 optimized for header)
  await sharp(inputPng)
    .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ quality: 90 })
    .toFile(path.join(publicDir, 'logo-navbar.png'));
  console.log('✅ Created public/logo-navbar.png (256x256)');

  // 4. Apple Touch Icon (180x180)
  await sharp(inputPng)
    .resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('✅ Created public/apple-touch-icon.png (180x180)');

  // 5. Favicon ICO (64x64 PNG format compatible with ico loaders)
  await sharp(inputPng)
    .resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(publicDir, 'favicon.ico'));
  console.log('✅ Created public/favicon.ico (64x64)');

  // 6. SVG wrapper for favicon.svg compatibility
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 992" width="100%" height="100%">
  <image href="/logo.png" width="1040" height="992" />
</svg>`;
  import('fs/promises').then(fs => fs.writeFile(path.join(publicDir, 'favicon.svg'), svgContent));
  console.log('✅ Updated public/favicon.svg');

  console.log('🎉 All logo and favicon assets generated successfully!');
}

processLogo().catch(console.error);
