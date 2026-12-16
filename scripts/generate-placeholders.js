const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const publicDir = path.join(__dirname, "..", "public");

const colors = {
  graphite: "#0f0f0f",
  graphiteLight: "#141414",
  metallic: "#c9c9c9",
  chrome: "#e8e8e8",
  electricBlue: "#3a7bff",
};

function createHeroSvg(title, subtitle) {
  return `
<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${colors.graphite}"/>
      <stop offset="100%" stop-color="${colors.graphiteLight}"/>
    </linearGradient>
    <linearGradient id="chrome" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="40%" stop-color="${colors.chrome}"/>
      <stop offset="60%" stop-color="${colors.metallic}"/>
      <stop offset="100%" stop-color="#6b7280"/>
    </linearGradient>
    <linearGradient id="stripe" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${colors.metallic}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${colors.metallic}" stop-opacity="0.08"/>
      <stop offset="100%" stop-color="${colors.metallic}" stop-opacity="0"/>
    </linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="8" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="1920" height="1080" fill="url(#bg)"/>
  <g transform="rotate(-35 960 540)">
    <rect x="-400" y="300" width="2800" height="4" fill="url(#stripe)"/>
    <rect x="-400" y="420" width="2800" height="2" fill="url(#stripe)"/>
    <rect x="-400" y="540" width="2800" height="6" fill="url(#stripe)"/>
    <rect x="-400" y="700" width="2800" height="2" fill="url(#stripe)"/>
  </g>
  <rect x="120" y="920" width="80" height="4" fill="${colors.electricBlue}" filter="url(#glow)"/>
  <text x="140" y="420" font-family="Arial, sans-serif" font-size="120" font-weight="700" fill="url(#chrome)" letter-spacing="-2">${title}</text>
  <text x="140" y="500" font-family="Arial, sans-serif" font-size="36" font-weight="300" fill="${colors.metallic}" letter-spacing="4">${subtitle}</text>
  <rect x="140" y="540" width="720" height="1" fill="${colors.metallic}" opacity="0.2"/>
</svg>`;
}

function createLogoSvg() {
  return `
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="chrome" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="50%" stop-color="${colors.chrome}"/>
      <stop offset="100%" stop-color="${colors.metallic}"/>
    </linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="6" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="512" height="512" fill="${colors.graphite}"/>
  <rect x="96" y="240" width="320" height="4" fill="${colors.electricBlue}" filter="url(#glow)"/>
  <text x="256" y="220" font-family="Arial, sans-serif" font-size="160" font-weight="700" fill="url(#chrome)" text-anchor="middle" letter-spacing="-4">NDD</text>
  <text x="256" y="310" font-family="Arial, sans-serif" font-size="28" font-weight="300" fill="${colors.metallic}" text-anchor="middle" letter-spacing="8">NU DREAM DECORS</text>
</svg>`;
}

async function generate() {
  const images = [
    { name: "hero-index.jpg", title: "PREMIUM CAR UPGRADES", subtitle: "GENUINE PARTS • EXPERT INSTALLATION • CHENNAI" },
    { name: "hero-about.jpg", title: "BUILT ON TRUST", subtitle: "CRAFTSMANSHIP • GENUINE PRODUCTS • WARRANTY BACKED" },
    { name: "hero-services.jpg", title: "OUR SERVICES", subtitle: "INTERIORS • AUDIO • LIGHTING • SUN FILMS • STYLING" },
    { name: "hero-contact.jpg", title: "GET IN TOUCH", subtitle: "ANNA NAGAR WEST EXTENSION • CHENNAI" },
  ];

  for (const img of images) {
    const svg = createHeroSvg(img.title, img.subtitle);
    await sharp(Buffer.from(svg))
      .jpeg({ quality: 90, progressive: true })
      .toFile(path.join(publicDir, img.name));
    console.log(`Generated ${img.name}`);
  }

  const logoSvg = createLogoSvg();
  await sharp(Buffer.from(logoSvg))
    .png({ quality: 95 })
    .toFile(path.join(publicDir, "logo.png"));
  console.log("Generated logo.png");
}

generate().catch((err) => {
  console.error("Error generating placeholders:", err);
  process.exit(1);
});
