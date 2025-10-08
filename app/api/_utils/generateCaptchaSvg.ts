export function generateCaptchaSvg(text: string) {
  const width = 180;
  const height = 60;
  const bg = "#f8fafb";

  let lettersSvg = "";
  const startX = 18;
  const gap = 30;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const x = startX + i * gap + (Math.random() * 6 - 3);
    const y = 38 + Math.floor(Math.random() * 6 - 3);
    const rotate = Math.floor(Math.random() * 30 - 15);
    const fontSize = 28 + Math.floor(Math.random() * 6);
    const shade = 40 + Math.floor(Math.random() * 80);

    lettersSvg += `<text x="${x}" y="${y}" font-size="${fontSize}" 
      font-family="Arial, Helvetica, sans-serif"
      transform="rotate(${rotate} ${x} ${y})"
      fill="rgb(${shade},${shade},${shade})"
      style="font-weight:700;letter-spacing:2px">${ch}</text>`;
  }

  let lines = "";
  for (let i = 0; i < 6; i++) {
    const x1 = Math.random() * width;
    const y1 = Math.random() * height;
    const x2 = Math.random() * width;
    const y2 = Math.random() * height;
    const strokeW = (Math.random() * 1.5 + 0.5).toFixed(2);
    lines += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(
      1
    )}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(
      1
    )}" stroke="rgba(120,120,120,0.25)" stroke-width="${strokeW}" />`;
  }

  let dots = "";
  for (let i = 0; i < 30; i++) {
    const cx = Math.random() * width;
    const cy = Math.random() * height;
    const r = Math.random() * 1.5 + 0.3;
    dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(
      1
    )}" r="${r.toFixed(2)}" fill="rgba(0,0,0,0.12)"/>`;
  }

  return `<?xml version="1.0" encoding="utf-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="${bg}" rx="6" />
    <g opacity="0.85">${lines}${dots}</g>
    <g>${lettersSvg}</g>
  </svg>`;
}
