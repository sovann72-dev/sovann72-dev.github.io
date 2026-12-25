/**
 * Procedural High-Contrast Architectural Plate Generator
 *
 * Synthesizes crisp, darkroom-grade monochrome architectural plates onto offscreen
 * canvases and returns PNG data URLs so every <img> in the demo:
 * - Loads instantaneously with zero external broken links
 * - Supports genuine `img.decode()` pre-decoding in the Receding Case-Study Sheet
 * - Embodies strict monochrome restraint with occasional architectural tension
 */

const cache = new Map();

function seededRand(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function addFineGrain(ctx, w, h, rand, alpha = 0.055) {
  const step = 4;
  ctx.save();
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const v = rand() > 0.5 ? 255 : 0;
      ctx.fillStyle = `rgba(${v},${v},${v},${rand() * alpha})`;
      ctx.fillRect(x, y, step, step);
    }
  }
  ctx.restore();
}

function drawRegistrationMarks(ctx, w, h, light = false) {
  const stroke = light ? 'rgba(12,12,14,0.28)' : 'rgba(255,255,255,0.28)';
  ctx.save();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1;
  const m = 24;
  const s = 8;
  const pts = [
    [m, m],
    [w - m, m],
    [m, h - m],
    [w - m, h - m],
  ];
  for (const [x, y] of pts) {
    ctx.beginPath();
    ctx.moveTo(x - s, y);
    ctx.lineTo(x + s, y);
    ctx.moveTo(x, y - s);
    ctx.lineTo(x, y + s);
    ctx.stroke();
  }
  ctx.restore();
}

export function generatePlate(kind, { width = 960, height = 720, variant = 0 } = {}) {
  const key = `${kind}:${width}x${height}:${variant}`;
  if (cache.has(key)) return cache.get(key);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  let hash = 2166136261 ^ variant;
  for (let i = 0; i < kind.length; i++) {
    hash ^= kind.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const rand = seededRand(hash);

  const isLight = kind === 'monolith-light';

  // Base architectural studio tone
  const bg = ctx.createLinearGradient(0, 0, width, height);
  if (isLight) {
    bg.addColorStop(0, '#f3f3f0');
    bg.addColorStop(1, '#dfdfda');
  } else {
    bg.addColorStop(0, '#0d0d0f');
    bg.addColorStop(0.55, '#141417');
    bg.addColorStop(1, '#070708');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Subtle architectural light wash
  const glow = ctx.createRadialGradient(
    width * (0.35 + rand() * 0.3),
    height * (0.3 + rand() * 0.25),
    width * 0.04,
    width * 0.5,
    height * 0.5,
    width * 0.72,
  );
  if (isLight) {
    glow.addColorStop(0, 'rgba(255,255,255,0.85)');
    glow.addColorStop(1, 'rgba(0,0,0,0.06)');
  } else {
    glow.addColorStop(0, 'rgba(255,255,255,0.14)');
    glow.addColorStop(0.6, 'rgba(255,255,255,0.03)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
  }
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const ink = (a) => (isLight ? `rgba(12,12,14,${a})` : `rgba(248,248,246,${a})`);

  switch (kind) {
    case 'hero-architecture': {
      // Dramatic architectural daylight shaft across brutalist ribbed monoliths
      const cols = 12;
      const cw = width / cols;
      for (let i = 0; i < cols; i++) {
        const shade = Math.sin((i / cols) * Math.PI) * 0.14 + 0.03;
        const grad = ctx.createLinearGradient(i * cw, 0, (i + 1) * cw, 0);
        grad.addColorStop(0, `rgba(255,255,255,${shade * 1.4})`);
        grad.addColorStop(0.42, `rgba(255,255,255,${shade * 0.25})`);
        grad.addColorStop(1, 'rgba(0,0,0,0.55)');
        ctx.fillStyle = grad;
        ctx.fillRect(i * cw, 0, cw - 1, height);
      }

      // Diagonal architectural beam
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(width * 0.12, 0);
      ctx.lineTo(width * 0.58, 0);
      ctx.lineTo(width * 0.94, height);
      ctx.lineTo(width * 0.44, height);
      ctx.closePath();
      const shaft = ctx.createLinearGradient(0, 0, width, height);
      shaft.addColorStop(0, 'rgba(255,255,255,0.18)');
      shaft.addColorStop(0.5, 'rgba(255,255,255,0.06)');
      shaft.addColorStop(1, 'rgba(255,255,255,0.01)');
      ctx.fillStyle = shaft;
      ctx.fill();
      ctx.restore();

      // Precision horizon & central optical reticle
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        const x = (width / 4) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(width * 0.66, height * 0.44, Math.min(width, height) * 0.24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(width * 0.66, height * 0.44, Math.min(width, height) * 0.11, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.34)';
      ctx.stroke();

      // Single 6px surgical vermilion datum point
      ctx.fillStyle = '#eb3621';
      ctx.fillRect(width * 0.66 - 3, height * 0.44 - 3, 6, 6);
      break;
    }

    case 'radar-matrix': {
      const cx = width * 0.52;
      const cy = height * 0.5;
      const maxR = Math.min(width, height) * 0.42;

      // Grid backdrop
      ctx.strokeStyle = ink(0.09);
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Concentric orbital rings
      for (let i = 1; i <= 6; i++) {
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR / 6) * i, 0, Math.PI * 2);
        ctx.strokeStyle = ink(i === 4 ? 0.55 : 0.18);
        ctx.lineWidth = i === 4 ? 1.5 : 1;
        ctx.stroke();
      }

      // Radial vectors + sector arc
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, maxR, -0.85, -0.2);
      ctx.closePath();
      ctx.fillStyle = ink(0.12);
      ctx.fill();

      for (let a = 0; a < 12; a++) {
        const ang = (a / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * (maxR * 0.22), cy + Math.sin(ang) * (maxR * 0.22));
        ctx.lineTo(cx + Math.cos(ang) * maxR, cy + Math.sin(ang) * maxR);
        ctx.strokeStyle = ink(0.2);
        ctx.stroke();
      }

      // Orbital target dot in vermilion
      const tx = cx + Math.cos(-0.48) * (maxR * 0.67);
      const ty = cy + Math.sin(-0.48) * (maxR * 0.67);
      ctx.fillStyle = '#eb3621';
      ctx.fillRect(tx - 4, ty - 4, 8, 8);
      break;
    }

    case 'wave-optics': {
      // Standing wave acoustic lines
      const lines = 26;
      for (let i = 0; i < lines; i++) {
        const t = i / (lines - 1);
        const baseY = height * (0.14 + t * 0.72);
        const amp = Math.sin(t * Math.PI) * height * 0.14;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 6) {
          const nx = x / width;
          const env = Math.sin(nx * Math.PI);
          const y =
            baseY +
            Math.sin(nx * Math.PI * 5 + t * 2.2) * amp * env +
            Math.cos(nx * Math.PI * 11 - t * 3.1) * (amp * 0.22) * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = ink(0.14 + Math.sin(t * Math.PI) * 0.56);
        ctx.lineWidth = i === 13 ? 1.8 : 1;
        ctx.stroke();
      }
      ctx.fillStyle = '#eb3621';
      ctx.fillRect(width * 0.5 - 3, height * 0.5 - 3, 6, 6);
      break;
    }

    case 'lens-refraction': {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const r = Math.min(width, height) * 0.36;

      // Glass refraction disc
      const disc = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, r * 0.08, cx, cy, r);
      disc.addColorStop(0, 'rgba(255,255,255,0.42)');
      disc.addColorStop(0.45, 'rgba(255,255,255,0.1)');
      disc.addColorStop(0.82, 'rgba(255,255,255,0.03)');
      disc.addColorStop(1, 'rgba(255,255,255,0.28)');
      ctx.fillStyle = disc;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Vernier calibration ticks around lens perimeter
      for (let i = 0; i < 72; i++) {
        const ang = (i / 72) * Math.PI * 2;
        const inner = i % 6 === 0 ? r * 0.86 : r * 0.93;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * inner, cy + Math.sin(ang) * inner);
        ctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
        ctx.strokeStyle = ink(i % 6 === 0 ? 0.72 : 0.25);
        ctx.lineWidth = i % 6 === 0 ? 1.4 : 1;
        ctx.stroke();
      }

      // Crossed focal axis
      ctx.strokeStyle = ink(0.26);
      ctx.beginPath();
      ctx.moveTo(cx - r * 1.35, cy);
      ctx.lineTo(cx + r * 1.35, cy);
      ctx.moveTo(cx, cy - r * 1.25);
      ctx.lineTo(cx, cy + r * 1.25);
      ctx.stroke();

      ctx.fillStyle = '#eb3621';
      ctx.fillRect(cx + r * 0.86, cy - 3, 6, 6);
      break;
    }

    case 'concrete-slices': {
      // Brutalist geometric slabs with crisp chiaroscuro shadows
      const blocks = [
        [0.08, 0.14, 0.34, 0.72, 0.24],
        [0.36, 0.24, 0.28, 0.62, 0.42],
        [0.58, 0.08, 0.34, 0.56, 0.16],
        [0.44, 0.54, 0.44, 0.34, 0.32],
      ];
      for (const [bx, by, bw, bh, lum] of blocks) {
        const x = bx * width;
        const y = by * height;
        const w = bw * width;
        const h = bh * height;
        const g = ctx.createLinearGradient(x, y, x + w, y + h);
        g.addColorStop(0, `rgba(255,255,255,${lum})`);
        g.addColorStop(0.6, `rgba(255,255,255,${lum * 0.25})`);
        g.addColorStop(1, 'rgba(0,0,0,0.7)');
        ctx.fillStyle = g;
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = ink(0.32);
        ctx.strokeRect(x + 0.5, y + 0.5, w, h);
      }
      // Architectural cut rule
      ctx.strokeStyle = ink(0.75);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(width * 0.08, height * 0.54);
      ctx.lineTo(width * 0.92, height * 0.54);
      ctx.stroke();
      break;
    }

    case 'oscilloscope': {
      // Precision chirp + decay waveform
      ctx.strokeStyle = ink(0.12);
      for (let i = 1; i < 8; i++) {
        const x = (width / 8) * i;
        ctx.beginPath();
        ctx.moveTo(x, height * 0.12);
        ctx.lineTo(x, height * 0.88);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(width * 0.08, height * 0.5);
      ctx.lineTo(width * 0.92, height * 0.5);
      ctx.strokeStyle = ink(0.28);
      ctx.stroke();

      // Stepped square-chirp decay envelope
      ctx.beginPath();
      for (let x = width * 0.1; x <= width * 0.9; x += 3) {
        const t = (x - width * 0.1) / (width * 0.8);
        const env = Math.exp(-t * 4.2) * Math.sin(Math.min(1, t * 24) * (Math.PI / 2));
        const freq = 38 * (1 - t * 0.44);
        const sq = Math.sign(Math.sin(t * freq * Math.PI)) * 0.68 + Math.sin(t * freq * 2.1 * Math.PI) * 0.32;
        const y = height * 0.5 - sq * env * height * 0.34;
        if (x === width * 0.1) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = ink(0.92);
      ctx.lineWidth = 2;
      ctx.stroke();

      // Peak trigger marker
      ctx.fillStyle = '#eb3621';
      ctx.fillRect(width * 0.13, height * 0.18, 6, 6);
      break;
    }

    case 'shutter-tiles': {
      const cols = 4;
      const rows = 3;
      const tw = width / cols;
      const th = height / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const isAccent = r === 1 && c === 2;
          const lum = ((r * 3 + c * 5) % 7) * 0.045 + 0.04;
          ctx.fillStyle = isAccent ? '#eb3621' : `rgba(255,255,255,${lum})`;
          ctx.fillRect(c * tw + 2, r * th + 2, tw - 4, th - 4);
          ctx.strokeStyle = ink(0.28);
          ctx.strokeRect(c * tw + 0.5, r * th + 0.5, tw, th);
        }
      }
      // Subtle diagonal architectural vector
      ctx.strokeStyle = ink(0.6);
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(width, 0);
      ctx.stroke();
      break;
    }

    case 'coordinate-field': {
      const cols = 6;
      const rows = 5;
      const dx = width / cols;
      const dy = height / rows;
      const focusX = width * 0.5;
      const focusY = height * 0.5;

      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const x = c * dx;
          const y = r * dy;
          const dist = Math.hypot(x - focusX, y - focusY) / Math.hypot(width, height);
          const alpha = Math.max(0.12, 1 - dist * 1.6);
          const arm = 7 + (1 - dist) * 8;
          ctx.strokeStyle = ink(alpha);
          ctx.lineWidth = dist < 0.22 ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.moveTo(x, y - arm);
          ctx.lineTo(x, y + arm);
          ctx.stroke();
        }
      }
      ctx.strokeStyle = ink(0.14);
      ctx.strokeRect(dx, dy, width - dx * 2, height - dy * 2);
      ctx.fillStyle = '#eb3621';
      ctx.fillRect(focusX - 4, focusY - 4, 8, 8);
      break;
    }

    case 'monolith-light':
    default: {
      // High-contrast daylight architectural print sheet
      ctx.strokeStyle = 'rgba(12,12,14,0.14)';
      ctx.lineWidth = 1;
      for (let i = 1; i < 4; i++) {
        const x = (width / 4) * i;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      // Dark architectural ink monolith block
      ctx.fillStyle = '#0c0c0e';
      ctx.fillRect(width * 0.16, height * 0.18, width * 0.34, height * 0.64);
      ctx.fillStyle = 'rgba(12,12,14,0.12)';
      ctx.fillRect(width * 0.54, height * 0.32, width * 0.3, height * 0.5);
      // Thin architectural datum line + vermilion index mark
      ctx.strokeStyle = '#0c0c0e';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(width * 0.16, height * 0.12);
      ctx.lineTo(width * 0.84, height * 0.12);
      ctx.stroke();
      ctx.fillStyle = '#eb3621';
      ctx.fillRect(width * 0.54, height * 0.18, 8, 8);
      break;
    }
  }

  // Crisp Swiss micro-coordinate stamp
  ctx.fillStyle = ink(0.45);
  ctx.font = '500 12px "Switzer", ui-sans-serif, system-ui, sans-serif';
  ctx.fillText(`PLATE // ${kind.toUpperCase()}`, 26, height - 22);

  drawRegistrationMarks(ctx, width, height, isLight);
  addFineGrain(ctx, width, height, rand, isLight ? 0.03 : 0.05);

  const dataUrl = canvas.toDataURL('image/png');
  cache.set(key, dataUrl);
  return dataUrl;
}
