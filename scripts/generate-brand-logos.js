const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public", "brand-logos");

const brands = [
  { slug: "maruti-suzuki", initials: "MS", name: "Maruti Suzuki" },
  { slug: "hyundai", initials: "H", name: "Hyundai" },
  { slug: "tata", initials: "T", name: "Tata" },
  { slug: "mahindra", initials: "M", name: "Mahindra" },
  { slug: "toyota", initials: "T", name: "Toyota" },
  { slug: "honda", initials: "H", name: "Honda" },
  { slug: "kia", initials: "K", name: "Kia" },
  { slug: "volkswagen", initials: "VW", name: "Volkswagen" },
  { slug: "skoda", initials: "S", name: "Skoda" },
  { slug: "renault", initials: "R", name: "Renault" },
  { slug: "mg", initials: "MG", name: "MG" },
  { slug: "jeep", initials: "J", name: "Jeep" },
];

function createLogoSvg(brand) {
  const isLong = brand.initials.length > 1;
  const fontSize = isLong ? 90 : 140;
  return `
<svg width="400" height="400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141414"/>
      <stop offset="100%" stop-color="#0f0f0f"/>
    </linearGradient>
    <linearGradient id="chrome" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="50%" stop-color="#e8e8e8"/>
      <stop offset="100%" stop-color="#c9c9c9"/>
    </linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="4" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="400" height="400" rx="20" fill="url(#bg)"/>
  <rect x="8" y="8" width="384" height="384" rx="16" fill="none" stroke="#c9c9c9" stroke-opacity="0.2" stroke-width="1"/>
  <rect x="180" y="320" width="40" height="4" fill="#3a7bff" filter="url(#glow)"/>
  <text x="200" y="230" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="700" fill="url(#chrome)" text-anchor="middle" letter-spacing="-2">${brand.initials}</text>
  <text x="200" y="280" font-family="Arial, sans-serif" font-size="22" font-weight="300" fill="#9ca3af" text-anchor="middle" letter-spacing="4">${brand.name.toUpperCase()}</text>
</svg>`;
}

async function generate() {
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  for (const brand of brands) {
    const svg = createLogoSvg(brand);
    await sharp(Buffer.from(svg))
      .png({ quality: 95 })
      .toFile(path.join(publicDir, `${brand.slug}.png`));
    console.log(`Generated ${brand.slug}.png`);
  }
}

generate().catch((err) => {
  console.error("Error generating brand logos:", err);
  process.exit(1);
});
