import sharp from 'sharp';

// Keep the social card aligned with the white and blue dithered identity.
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#2857ef"/></pattern><linearGradient id="fade" x2="0" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient><mask id="dither"><rect width="1200" height="630" fill="url(#fade)"/></mask></defs>
<rect width="1200" height="630" fill="#fff"/>
<text x="64" y="90" font-size="40" font-family="Arial,sans-serif" letter-spacing="-2" font-weight="bold" fill="#151619">pruven</text>
<text x="64" y="165" font-size="12" font-family="monospace" letter-spacing="2" fill="#666b75">INDEPENDENT SOFTWARE STUDIO</text>
<text x="60" y="305" font-size="115" letter-spacing="-7" font-family="Arial,sans-serif" fill="#151619">We make</text>
<text x="60" y="422" font-size="115" letter-spacing="-7" font-family="Arial,sans-serif" fill="#2857ef">software.</text>
<path d="M540 630V500C690 380 820 570 1200 415V630Z" fill="url(#dots)"/>
<text x="64" y="555" font-size="15" font-family="monospace" fill="#666b75">PRODUCTS / DESIGN / DEVELOPMENT</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile('public/og.png');
