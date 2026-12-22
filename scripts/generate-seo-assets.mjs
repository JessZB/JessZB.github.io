import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const faviconSvgPath = path.join(publicDir, 'favicon.svg');

/**
 * Encodes one or more PNG buffers into a single valid Windows .ico binary.
 * Uses the modern PNG-in-ICO format supported by all browsers and crawlers.
 */
function encodeIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // Image type: 1 = icon (.ico)
  header.writeUInt16LE(entries.length, 4); // Image count

  const dirSize = entries.length * 16;
  let offset = 6 + dirSize;
  const dirEntries = [];

  for (const { size, buffer } of entries) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // Width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // Height
    entry.writeUInt8(0, 2); // Color palette count
    entry.writeUInt8(0, 3); // Reserved
    entry.writeUInt16LE(1, 4); // Color planes
    entry.writeUInt16LE(32, 6); // Bits per pixel
    entry.writeUInt32LE(buffer.length, 8); // Image size in bytes
    entry.writeUInt32LE(offset, 12); // Offset from start of file
    dirEntries.push(entry);
    offset += buffer.length;
  }

  return Buffer.concat([header, ...dirEntries, ...entries.map((e) => e.buffer)]);
}

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="glow" cx="85%" cy="18%" r="55%">
      <stop offset="0%" stop-color="#F5A623" stop-opacity="0.16"/>
      <stop offset="55%" stop-color="#E74C3C" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#14100D" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="bar" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#F5C542"/>
      <stop offset="100%" stop-color="#E74C3C"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="#14100D"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <!-- Subtle architectural grid lines -->
  <g stroke="#FAF6EE" stroke-opacity="0.035" stroke-width="1">
    <line x1="0" y1="158" x2="1200" y2="158"/>
    <line x1="0" y1="315" x2="1200" y2="315"/>
    <line x1="0" y1="472" x2="1200" y2="472"/>
    <line x1="300" y1="0" x2="300" y2="630"/>
    <line x1="600" y1="0" x2="600" y2="630"/>
    <line x1="900" y1="0" x2="900" y2="630"/>
  </g>

  <!-- Left vertical accent bar -->
  <rect x="64" y="64" width="10" height="502" rx="5" fill="url(#bar)"/>

  <!-- Brand monogram badge (top right) -->
  <g transform="translate(1038, 64)">
    <rect x="0" y="0" width="96" height="96" rx="22" fill="#1D1713" stroke="#F5A623" stroke-width="2.5"/>
    <path fill="#F5C542" transform="translate(0, 0) scale(1.5)" d="M10 18H30V23.2L17.8 40.8H30V46H10V40.8L22.2 23.2H10Z"/>
    <path fill="#E74C3C" fill-rule="evenodd" transform="translate(0, 0) scale(1.5)" d="M34 18H45.8C50.3 18 53 20.6 53 24.8C53 27.8 51.5 30 48.9 31C52.1 32 54 34.7 54 38.5C54 43.1 50.8 46 45.5 46H34ZM39.5 22.8V29.2H44.8C46.8 29.2 47.9 28 47.9 26C47.9 24 46.8 22.8 44.8 22.8ZM39.5 33.8V41.2H45.2C47.5 41.2 48.8 39.8 48.8 37.5C48.8 35.2 47.5 33.8 45.2 33.8Z"/>
  </g>

  <!-- Eyebrow -->
  <text x="114" y="136" fill="#F5A623" font-family="'Segoe UI', 'DejaVu Sans', Arial, sans-serif" font-size="26" font-weight="700" letter-spacing="4">JESSZB.DEV &#183; PORTAFOLIO</text>

  <!-- Main heading -->
  <text x="114" y="270" fill="#FAF6EE" font-family="'Segoe UI', 'DejaVu Sans', Arial, sans-serif" font-size="92" font-weight="800" letter-spacing="-1">Jes&#250;s Zapata</text>

  <!-- Accent divider -->
  <rect x="114" y="308" width="150" height="7" rx="3.5" fill="#F5A623"/>

  <!-- Role subtitle -->
  <text x="114" y="378" fill="#D6C7B2" font-family="'Segoe UI', 'DejaVu Sans', Arial, sans-serif" font-size="33" font-weight="600">Ingeniero en Inform&#225;tica &#183; Analista IT &#183; Full-Stack Developer</text>

  <!-- Core stack -->
  <text x="114" y="438" fill="#B5A48E" font-family="'Segoe UI', 'DejaVu Sans', Arial, sans-serif" font-size="25" font-weight="400">PHP 8 &#183; Node.js &#183; TypeScript &#183; React &#183; SQL &#183; OpenAI &#183; Seguridad</text>

  <!-- Footer meta -->
  <text x="114" y="546" fill="#8F7E6A" font-family="'Segoe UI', 'DejaVu Sans', Arial, sans-serif" font-size="22" font-weight="500" letter-spacing="0.5">jesszb.github.io  &#183;  Venezuela &#183; Remoto (UTC-4)</text>
</svg>`;

async function main() {
  const faviconSvg = await fs.readFile(faviconSvgPath);

  const pngTargets = [
    { name: 'favicon-48x48.png', size: 48 },
    { name: 'favicon-96x96.png', size: 96 },
    { name: 'apple-touch-icon.png', size: 180 },
    { name: 'icon-192.png', size: 192 },
    { name: 'icon-512.png', size: 512 },
  ];

  for (const { name, size } of pngTargets) {
    await sharp(faviconSvg, { density: 384 })
      .resize(size, size)
      .png()
      .toFile(path.join(publicDir, name));
  }

  const icoSizes = [16, 32, 48];
  const icoEntries = await Promise.all(
    icoSizes.map(async (size) => ({
      size,
      buffer: await sharp(faviconSvg, { density: 384 }).resize(size, size).png().toBuffer(),
    })),
  );
  const icoBuffer = encodeIco(icoEntries);
  await fs.writeFile(path.join(publicDir, 'favicon.ico'), icoBuffer);

  await sharp(Buffer.from(ogSvg), { density: 144 })
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toFile(path.join(publicDir, 'og-image.png'));

  console.log('Generated SEO assets in public/: favicon.ico, PNG icons, og-image.png');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
