// Dibuja en canvas las caras del gafete y la cinta, con las tipografías del sitio.
const UV = '#7b3cff';
const UV_DEEP = '#1a0b3b';
const INK = '#0c0a12';

const loadImage = src =>
  new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

const roundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
};

// Dibuja la foto cubriendo el área; focusY elige qué parte vertical se conserva (0 arriba, 1 abajo).
const drawCover = (ctx, img, x, y, w, h, focusY = 0.5, focusX = 0.5, zoom = 1) => {
  const scale = Math.max(w / img.width, h / img.height) * zoom;
  const sw = w / scale;
  const sh = h / scale;
  const sx = (img.width - sw) * focusX;
  const sy = (img.height - sh) * focusY;
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
};

const barcode = (ctx, x, y, w, h, seed = 7) => {
  let s = seed;
  let cx = x;
  while (cx < x + w) {
    s = (s * 9301 + 49297) % 233280;
    const bw = 2 + Math.floor((s / 233280) * 7);
    if ((s & 3) !== 0) ctx.fillRect(cx, y, bw, h);
    cx += bw + 3;
  }
};

const grain = (ctx, w, h, alpha = 0.05) => {
  const img = ctx.getImageData(0, 0, w, h);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 255 * alpha;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
};

const fontsReady = () =>
  Promise.all([
    document.fonts.load('700 120px "Clash Display"'),
    document.fonts.load('500 40px "Satoshi"'),
    document.fonts.load('500 30px "JetBrains Mono"')
  ]).catch(() => null);

export async function buildFront(photoSrc, opts = {}) {
  await fontsReady();
  const W = 1024;
  const H = 1440;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, W, H);

  // ranura del clip
  ctx.fillStyle = '#000';
  roundRect(ctx, W / 2 - 90, 46, 180, 30, 15);
  ctx.fill();

  // encabezado
  ctx.textBaseline = 'alphabetic';
  if (opts.pass) {
    ctx.fillStyle = UV;
    ctx.fillRect(0, 100, W, 70);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 46px "Clash Display"';
    ctx.textAlign = 'center';
    ctx.fillText('ALL ACCESS', W / 2, 152);
    ctx.textAlign = 'left';
  } else {
    ctx.fillStyle = '#9d97ab';
    ctx.font = '500 28px "JetBrains Mono"';
    ctx.fillText('UAEH', 72, 150);
    ctx.textAlign = 'right';
    ctx.fillText('ING. TELECOM', W - 72, 150);
    ctx.textAlign = 'left';
  }

  // panel de la foto
  const px = 72;
  const py = 190;
  const pw = W - 144;
  const ph = 760;
  ctx.save();
  roundRect(ctx, px, py, pw, ph, 36);
  ctx.clip();
  const g = ctx.createLinearGradient(0, py, 0, py + ph);
  g.addColorStop(0, UV);
  g.addColorStop(1, UV_DEEP);
  ctx.fillStyle = g;
  ctx.fillRect(px, py, pw, ph);
  // retícula sutil
  ctx.strokeStyle = 'rgba(255,255,255,.08)';
  ctx.lineWidth = 2;
  for (let x = px; x < px + pw; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, py);
    ctx.lineTo(x, py + ph);
    ctx.stroke();
  }
  for (let y = py; y < py + ph; y += 64) {
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px + pw, y);
    ctx.stroke();
  }
  // texto fantasma
  ctx.fillStyle = 'rgba(255,255,255,.10)';
  ctx.font = '700 300px "Clash Display"';
  ctx.textAlign = 'center';
  ctx.fillText('GG', W / 2, py + 300);
  ctx.textAlign = 'left';

  const photo = await loadImage(photoSrc);
  if (photo) drawCover(ctx, photo, px, py, pw, ph, opts.focusY ?? 0.3, opts.focusX ?? 0.5, opts.zoom ?? 1);
  ctx.restore();

  // nombre
  ctx.fillStyle = '#f2f0f7';
  ctx.font = '700 104px "Clash Display"';
  ctx.fillText('GABRIEL', 72, 1080);
  ctx.fillText('GARCÍA', 72, 1180);

  ctx.fillStyle = '#a98bff';
  ctx.font = '500 30px "JetBrains Mono"';
  ctx.fillText('ESTUDIANTE · TELECOMUNICACIONES', 72, 1240);

  // pie
  ctx.fillStyle = 'rgba(255,255,255,.12)';
  ctx.fillRect(72, 1290, W - 144, 2);
  ctx.fillStyle = '#9d97ab';
  ctx.font = '500 26px "JetBrains Mono"';
  ctx.fillText(opts.pass ? 'TOUR 2022 — 2027' : '2022 — 2027', 72, 1360);
  ctx.fillStyle = '#f2f0f7';
  barcode(ctx, W - 72 - 330, 1320, 330, 52);

  grain(ctx, W, H, 0.06);
  return c.toDataURL('image/png');
}

export async function buildBack(photoSrc) {
  await fontsReady();
  const W = 1024;
  const H = 1440;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, '#2a0f63');
  g.addColorStop(1, INK);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // foto a sangre, en duotono morado y oscurecida para que el texto se lea
  const photo = photoSrc ? await loadImage(photoSrc) : null;
  if (photo) {
    ctx.save();
    ctx.filter = 'grayscale(1) contrast(1.1)';
    drawCover(ctx, photo, 0, 0, W, H, 0.3);
    ctx.filter = 'none';
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = '#7b3cff';
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    const shade = ctx.createLinearGradient(0, 0, 0, H);
    shade.addColorStop(0, 'rgba(12,10,18,.75)');
    shade.addColorStop(0.35, 'rgba(12,10,18,.15)');
    shade.addColorStop(0.65, 'rgba(12,10,18,.2)');
    shade.addColorStop(1, 'rgba(12,10,18,.92)');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  ctx.fillStyle = '#000';
  roundRect(ctx, W / 2 - 90, 46, 180, 30, 15);
  ctx.fill();

  // onda de señal (solo sin foto)
  if (!photo) {
  ctx.strokeStyle = 'rgba(169,139,255,.55)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (let x = 72; x <= W - 72; x += 4) {
    const t = (x - 72) / (W - 144);
    const y = 700 + Math.sin(t * Math.PI * 8) * 110 * Math.sin(t * Math.PI);
    if (x === 72) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  }

  ctx.fillStyle = '#f2f0f7';
  ctx.font = '700 150px "Clash Display"';
  ctx.fillText('GABGARI', 72, 330);
  ctx.fillStyle = '#d6d2e0';
  ctx.font = '500 30px "JetBrains Mono"';
  ctx.fillText('SI ENCUENTRAS ESTE GAFETE,', 72, 1150);
  ctx.fillText('VISITA GABGARI.GITHUB.IO', 72, 1200);
  ctx.fillStyle = '#f2f0f7';
  barcode(ctx, 72, 1290, W - 144, 70, 13);
  grain(ctx, W, H, 0.06);
  return c.toDataURL('image/png');
}

export async function buildStrap(word = 'GABGARI') {
  await fontsReady();
  const H = 128;
  const W = 1024;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4c1d95';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(255,255,255,.18)';
  ctx.fillRect(0, 10, W, 3);
  ctx.fillRect(0, H - 13, W, 3);
  ctx.fillStyle = '#f2f0f7';
  ctx.font = '600 54px "Clash Display"';
  ctx.textBaseline = 'middle';
  const step = W / 2;
  for (let x = 40; x < W; x += step) {
    ctx.fillText(word, x, H / 2 + 3);
    ctx.fillStyle = '#a98bff';
    ctx.fillText('✕', x + 300, H / 2 + 3);
    ctx.fillStyle = '#f2f0f7';
  }
  return c.toDataURL('image/png');
}
