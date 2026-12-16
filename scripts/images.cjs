const sharp = require(process.argv[2]);
const src = process.argv[3], out = 'public/img';
(async () => {
  const base = sharp(src).flatten({ background: '#F2E9E2' });
  for (const w of [1280, 860]) {
    await base.clone().resize(w).avif({ quality: 55 }).toFile(`${out}/kethelyn-hero-${w}.avif`);
    await base.clone().resize(w).webp({ quality: 78 }).toFile(`${out}/kethelyn-hero-${w}.webp`);
  }
  await base.clone().resize(1280).jpeg({ quality: 80, mozjpeg: true }).toFile(`${out}/kethelyn-hero-1280.jpg`);
  // portrait crop for the sticky section (figure side of photo)
  const crop = { left: 700, top: 40, width: 560, height: 692 };
  await base.clone().extract(crop).webp({ quality: 80 }).toFile(`${out}/kethelyn-retrato.webp`);
  await base.clone().extract(crop).jpeg({ quality: 80, mozjpeg: true }).toFile(`${out}/kethelyn-retrato.jpg`);
  // Open Graph 1200x630
  await base.clone().resize(1200, 630, { fit: 'cover', position: 'right' }).jpeg({ quality: 82 }).toFile(`${out}/og-kethelyn.jpg`);
})();
