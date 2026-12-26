// Doppelseitiger Flyer A6 (105 × 148 mm) mit 3 mm Beschnitt, 300 dpi: vorne eine Botschaft und das Handy mit der Mitteilung,
// hinten QR-Code, Sammelcode und Kontakt. Ergebnis: ZIP mit zwei JPGs (z. B. dm-Fotodruck) und einer zweiseitigen Druck-PDF (Druckerei).
// Wird erst geladen, wenn ein Admin einen Flyer erstellt.
const MM = 300 / 25.4;                       // Pixel je Millimeter bei 300 dpi
export const BLEED = 3, TRIM_W = 105, TRIM_H = 148;
export const W = Math.round((TRIM_W + 2 * BLEED) * MM), H = Math.round((TRIM_H + 2 * BLEED) * MM); // 1311 × 1819
const X = Math.round((BLEED + 6) * MM);      // Text mindestens 6 mm innerhalb der Schnittkante
const DOT = 5 * MM;                          // mittlerer Abstand der Hintergrundpunkte
const INK = '#1b2350', COVER = '#ffcb2e', PAPER = '#ffffff', SOFT = '#565d7c';
const SANS = 'Figtree, "Segoe UI", -apple-system, system-ui, Roboto, sans-serif';
const font = (weight, size) => `${weight} ${size}px ${SANS}`;

function fit(g, text, weight, size, maxW) { // Schriftgröße verkleinern, bis der Text in die Breite passt
  do g.font = font(weight, size); while (g.measureText(text).width > maxW && --size > 10);
  return size;
}
function wrap(g, text, x, y, width, lineHeight) {
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (g.measureText(next).width > width && line) { g.fillText(line, x, y); y += lineHeight; line = word; } else line = next;
  }
  g.fillText(line, x, y);
  return y + lineHeight;
}
function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
function ground(g, color, dot) { // Fläche mit gestreuten Punkten wie in der App; fester Startwert, damit jeder Flyer gleich aussieht
  g.fillStyle = color; g.fillRect(0, 0, W, H);
  g.fillStyle = dot;
  let seed = 7;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, pts = [];
  for (let i = 0; i < 9000; i++) {
    const x = rnd() * W, y = rnd() * H, min = DOT * (.45 + rnd() * .75), r = 1.8 + rnd() * 2;
    if (pts.some(([a, b]) => Math.hypot(a - x, b - y) < min)) continue;
    pts.push([x, y]);
    g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
}
function at(g, x, y, deg, draw) { g.save(); g.translate(x, y); g.rotate(deg * Math.PI / 180); draw(); g.restore(); }
function shadow(g, blur, y, alpha) { g.shadowColor = `rgba(27, 35, 80, ${alpha})`; g.shadowBlur = blur; g.shadowOffsetY = y; }
const flat = (g) => { g.shadowColor = 'transparent'; };

function book(g, x, y, deg, color) { // Schulheft: Umschlag, dunkler Rücken, leeres Etikett
  at(g, x, y, deg, () => {
    shadow(g, 30, 10, 0.3); roundRect(g, -230, -320, 460, 640, 26); g.fillStyle = color; g.fill(); flat(g);
    g.save(); g.clip(); g.fillStyle = 'rgba(27, 35, 80, .42)'; g.fillRect(-230, -320, 46, 640); g.restore();
    roundRect(g, -130, -250, 300, 150, 12); g.fillStyle = PAPER; g.fill();
    g.fillStyle = '#c9cfe6'; g.fillRect(-100, -190, 240, 4); g.fillRect(-100, -145, 240, 4);
  });
}
function note(g, icon, y, title, body, time) { // Mitteilung auf dem Sperrbildschirm
  shadow(g, 34, 12, 0.45); roundRect(g, -372, y, 744, 156, 40); g.fillStyle = PAPER; g.fill(); flat(g);
  g.drawImage(icon, -342, y + 30, 96, 96);
  g.fillStyle = INK; g.font = font(800, 40); g.fillText(title, -220, y + 68);
  g.font = font(500, 40); g.fillText(body, -220, y + 118);
  g.fillStyle = SOFT; g.font = font(500, 30); g.textAlign = 'right'; g.fillText(time, 342, y + 64); g.textAlign = 'left';
}
function phone(g, icon) { // Mitte oben = 0/0; unten läuft es hinter das Band
  shadow(g, 70, 24, 0.5); roundRect(g, -424, 0, 848, 1300, 118); g.fillStyle = '#0b1128'; g.fill(); flat(g);
  g.save(); roundRect(g, -400, 24, 800, 1260, 96); g.clip();
  const night = g.createLinearGradient(0, 0, 0, 860);
  night.addColorStop(0, '#0e1530'); night.addColorStop(1, '#33468f');
  g.fillStyle = night; g.fillRect(-400, 24, 800, 1260);
  let seed = 4711; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(255, 255, 255, ${0.2 + rnd() * 0.5})`; g.beginPath(); g.arc(-400 + rnd() * 800, 24 + rnd() * 800, 1 + rnd() * 2, 0, Math.PI * 2); g.fill(); }
  g.restore();
  roundRect(g, -100, 52, 200, 52, 26); g.fillStyle = '#05081a'; g.fill();
  g.fillStyle = PAPER; g.textAlign = 'center';
  g.font = font(600, 42); g.fillText('Montag', 0, 172);
  g.font = font(800, 196); g.fillText('06:41', 0, 340);
  g.textAlign = 'left';
  note(g, icon, 396, 'Vertretung · Heute', '1. Std. · Mathematik – Entfall', 'jetzt');
}

function front(g, icon, { site }) {
  ground(g, COVER, 'rgba(27, 35, 80, .2)');
  const band = H - 338, inner = W - 2 * X;
  // Botschaft
  g.fillStyle = INK;
  const size = fit(g, 'Erste Stunde', 900, 190, inner);
  g.fillText('Erste Stunde', X - 8, 262);
  g.fillText('fällt aus?', X - 8, 262 + size * 0.98);
  // Hefte und Handy
  book(g, 150, 1130, -17, '#cf3128'); book(g, 1175, 1290, 15, '#1b7f48'); book(g, 1120, 1010, 9, '#2d3fc4');
  at(g, W / 2 + 6, 812, -4, () => phone(g, icon));
  // Antwort auf einem Etikett, quer über dem Handy
  at(g, W / 2, 660, -4, () => {
    g.font = font(900, 164); const w = Math.min(g.measureText('Schlaf weiter.').width, inner - 90);
    fit(g, 'Schlaf weiter.', 900, 164, w);
    shadow(g, 36, 14, 0.35); roundRect(g, -w / 2 - 44, -122, w + 88, 222, 24); g.fillStyle = INK; g.fill(); flat(g);
    g.fillStyle = COVER; g.textAlign = 'center'; g.fillText('Schlaf weiter.', 0, 46); g.textAlign = 'left';
  });
  // Band mit Absender
  g.fillStyle = INK; g.fillRect(0, band, W, H - band);
  g.drawImage(icon, X, band + 58, 154, 154);
  g.fillStyle = PAPER; g.font = font(900, 92); g.fillText('Alltag', X + 188, band + 132);
  g.font = font(500, 37); g.fillText('Dein Schultag in einer App. Kostenlos.', X + 190, band + 194);
  g.fillStyle = COVER; g.textAlign = 'right';
  fit(g, site, 900, 58, 480); g.fillText(site, W - X, band + 130);
  g.textAlign = 'left';
}

function back(g, icon, { code, until, email, site, name, address }) {
  ground(g, INK, 'rgba(255, 255, 255, .17)');
  const inner = W - 2 * X, shown = `${code.slice(0, 3)} ${code.slice(3)}`;
  g.fillStyle = COVER; fit(g, 'Hol’s dir aufs Handy.', 900, 150, inner);
  g.fillText('Hol’s dir aufs Handy.', X - 5, 232);
  g.fillStyle = PAPER; g.font = font(500, 43);
  wrap(g, 'Stundenplan, Vertretungen, Hausaufgaben und Noten in einer App. Für EduPage, WebUntis und Schulmanager.', X, 330, inner, 60);

  // Gelbe Karte: scannen, registrieren, Code eingeben
  const cy = 500, ch = 838, pad = 52, matrix = qr(/^https?:/.test(site) ? site : `https://${site}`), box = 400;
  roundRect(g, X, cy, inner, ch, 40); g.fillStyle = COVER; g.fill();
  const sx = matrix ? X + pad + box + 48 : X + pad, sw = W - X - 40 - sx;
  if (matrix) {
    roundRect(g, X + pad, cy + pad, box, box, 24); g.fillStyle = PAPER; g.fill();
    const n = matrix.length, m = Math.floor(box / (n + 8)), o = Math.round((box - n * m) / 2); // mindestens 4 Module Ruhezone
    g.fillStyle = '#000';
    matrix.forEach((row, r) => row.forEach((on, c) => { if (on) g.fillRect(X + pad + o + c * m, cy + pad + o + r * m, m, m); }));
  }
  [[matrix ? 'Scannen' : 'Öffnen', site], ['Registrieren', 'mit Einladungscode'], ['Loslegen', 'Schule verbinden, fertig']].forEach(([t, s], i) => {
    const y = cy + 88 + i * 138;
    g.beginPath(); g.arc(sx + 34, y + 6, 34, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
    g.fillStyle = COVER; g.font = font(900, 40); g.textAlign = 'center'; g.fillText(String(i + 1), sx + 34, y + 20); g.textAlign = 'left';
    g.fillStyle = INK; g.font = font(900, 54); g.fillText(t, sx + 90, y + 14);
    fit(g, s, 500, 37, sw - 90); g.fillText(s, sx + 90, y + 62);
  });
  const ky = cy + pad + box + 40, kh = ch - pad - box - 40 - pad;
  roundRect(g, X + pad, ky, inner - 2 * pad, kh, 24); g.fillStyle = PAPER; g.fill();
  g.fillStyle = INK; g.font = font(800, 40); g.fillText('Dein Einladungscode', X + pad + 40, ky + 66);
  g.fillStyle = SOFT; g.font = font(500, 34); g.textAlign = 'right';
  g.fillText(until ? `gültig bis ${until}` : 'ohne Ablaufdatum', W - X - pad - 40, ky + 66); g.textAlign = 'left';
  if ('letterSpacing' in g) g.letterSpacing = '12px';
  g.fillStyle = INK; fit(g, shown, 900, 218, inner - 2 * pad - 80);
  g.textAlign = 'center'; g.fillText(shown, W / 2 + 6, ky + 250); g.textAlign = 'left';
  if ('letterSpacing' in g) g.letterSpacing = '0px';

  g.fillStyle = PAPER; g.font = font(500, 36);
  let y = wrap(g, 'iPhone: In Safari „Teilen“ und „Zum Home-Bildschirm“ antippen, dann kommen auch die Mitteilungen.', X, cy + ch + 78, inner, 48) + 16;
  if (email) { g.fillStyle = COVER; fit(g, `Fragen? ${email}`, 800, 40, inner); g.fillText(`Fragen? ${email}`, X, y); }
  g.fillStyle = 'rgba(255, 255, 255, .82)'; g.font = font(500, 28);
  y = H - X - 88;
  g.drawImage(icon, X, y - 20, 108, 108);
  y = wrap(g, 'Schülerprojekt bei Jugend forscht 2027. Ohne Werbung.', X + 134, y + 8, inner - 134, 37);
  if (name) wrap(g, `Verantwortlich: ${[name, address].filter(Boolean).join(', ')}`, X + 134, y, inner - 134, 37);
}

// QR-Code (ISO 18004): Byte-Modus, Fehlerkorrektur M, Größe 1 bis 6 (bis 106 Zeichen). Ergebnis: Zeilen mit true = dunkel, null = Text zu lang
export function qr(text) {
  const data = new TextEncoder().encode(text), TOTAL = [26, 44, 70, 100, 134, 172], EC = [10, 16, 26, 18, 24, 16], BLOCKS = [1, 1, 1, 2, 2, 4];
  const v = TOTAL.findIndex((t, i) => t - EC[i] * BLOCKS[i] >= data.length + 2);
  if (v < 0) return null;
  const n = 21 + 4 * v, ec = EC[v], blocks = BLOCKS[v], cap = TOTAL[v] - ec * blocks;
  // Daten: Modus 0100, Länge (8 Bit), Bytes, Abschluss, Auffüllen
  const bits = [], put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  put(4, 4); put(data.length, 8); data.forEach((b) => put(b, 8)); put(0, 4);
  const bytes = [];
  for (let i = 0; i < bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8).join('').padEnd(8, '0'), 2));
  for (let p = 0xec; bytes.length < cap; p ^= 0xec ^ 0x11) bytes.push(p);
  // Reed-Solomon über GF(256), Polynom 0x11d
  const mul = (a, b) => { let r = 0; for (let i = 7; i >= 0; i--) r = (r << 1) ^ ((r >>> 7) * 0x11d) ^ (((b >>> i) & 1) * a); return r; };
  const gen = Array(ec).fill(0); gen[ec - 1] = 1;
  for (let i = 0, root = 1; i < ec; i++, root = mul(root, 2)) for (let j = 0; j < ec; j++) gen[j] = mul(gen[j], root) ^ (gen[j + 1] || 0);
  const per = cap / blocks, parts = Array.from({ length: blocks }, (_, i) => bytes.slice(i * per, (i + 1) * per)); // bei M bis Größe 6 sind alle Blöcke gleich lang
  const check = parts.map((d) => d.reduce((r, b) => { const f = b ^ r[0]; return [...r.slice(1), 0].map((x, j) => x ^ mul(gen[j], f)); }, Array(ec).fill(0)));
  const stream = [];
  for (let i = 0; i < per; i++) parts.forEach((d) => stream.push(d[i]));
  for (let i = 0; i < ec; i++) check.forEach((d) => stream.push(d[i]));
  // Feste Muster: drei Sucher, Ausrichtung, Takt
  const grid = Array.from({ length: n }, () => Array(n).fill(false)), fixed = Array.from({ length: n }, () => Array(n).fill(false));
  const set = (r, c, on) => { if (r >= 0 && c >= 0 && r < n && c < n) { grid[r][c] = !!on; fixed[r][c] = true; } };
  for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [r, c] of [[3, 3], [3, n - 4], [n - 4, 3]]) for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const d = Math.max(Math.abs(x), Math.abs(y)); set(r + y, c + x, d !== 2 && d !== 4); }
  if (v) for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) set(n - 7 + y, n - 7 + x, Math.max(Math.abs(x), Math.abs(y)) !== 1);
  const format = (m) => { // Fehlerkorrektur M = 00, dazu die Maske, BCH-gesichert
    let r = m; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
    const f = ((m << 10) | r) ^ 0x5412, bit = (i) => (f >>> i) & 1;
    for (let i = 0; i <= 5; i++) set(i, 8, bit(i));
    set(7, 8, bit(6)); set(8, 8, bit(7)); set(8, 7, bit(8));
    for (let i = 9; i < 15; i++) set(8, 14 - i, bit(i));
    for (let i = 0; i < 8; i++) set(8, n - 1 - i, bit(i));
    for (let i = 8; i < 15; i++) set(n - 15 + i, 8, bit(i));
    set(n - 8, 8, 1);
  };
  format(0);
  let k = 0;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
      const c = right - j, r = ((right + 1) & 2) === 0 ? n - 1 - i : i;
      if (!fixed[r][c]) { grid[r][c] = !!((stream[k >> 3] >>> (7 - (k & 7))) & 1); k++; }
    }
  }
  const MASK = [(r, c) => (r + c) % 2, (r) => r % 2, (r, c) => c % 3, (r, c) => (r + c) % 3, (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2,
    (r, c) => ((r * c) % 2) + ((r * c) % 3), (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2, (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2];
  const apply = (m) => { for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!fixed[r][c] && MASK[m](r, c) === 0) grid[r][c] = !grid[r][c]; };
  const penalty = () => { // lange Reihen, 2×2-Flächen, ungleiches Schwarz-Weiß-Verhältnis
    let p = 0, dark = 0;
    for (let a = 0; a < n; a++) for (const line of [(b) => grid[a][b], (b) => grid[b][a]]) for (let b = 1, run = 1; b <= n; b++) { if (b < n && line(b) === line(b - 1)) run++; else { if (run >= 5) p += run - 2; run = 1; } }
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { dark += grid[r][c]; if (r && c && grid[r][c] === grid[r - 1][c] && grid[r][c] === grid[r][c - 1] && grid[r][c] === grid[r - 1][c - 1]) p += 3; }
    return p + Math.floor(Math.abs(dark / (n * n) - 0.5) * 20) * 10;
  };
  let best = 0, low = Infinity;
  for (let m = 0; m < 8; m++) { apply(m); format(m); const p = penalty(); if (p < low) { low = p; best = m; } apply(m); }
  apply(best); format(best);
  return grid;
}

// ZIP ohne Kompression (JPEG und PDF sind schon gepackt): Dateikopf je Datei, Inhaltsverzeichnis, Abschluss
const CRC = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (d) => { let c = 0xffffffff; for (const b of d) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
export function zip(files, now = new Date()) {
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const parts = [], dir = [];
  let offset = 0;
  for (const f of files) {
    const name = new TextEncoder().encode(f.name), crc = crc32(f.data), size = f.data.length;
    const head = new DataView(new ArrayBuffer(30));
    [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, 0, 2], [12, date, 2], [14, crc, 4], [18, size, 4], [22, size, 4], [26, name.length, 2], [28, 0, 2]]
      .forEach(([o, v, n]) => (n === 4 ? head.setUint32(o, v, true) : head.setUint16(o, v, true)));
    const cd = new DataView(new ArrayBuffer(46));
    [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, 0, 2], [14, date, 2], [16, crc, 4], [20, size, 4], [24, size, 4], [28, name.length, 2],
      [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, offset, 4]]
      .forEach(([o, v, n]) => (n === 4 ? cd.setUint32(o, v, true) : cd.setUint16(o, v, true)));
    parts.push(new Uint8Array(head.buffer), name, f.data);
    dir.push(new Uint8Array(cd.buffer), name);
    offset += 30 + name.length + size;
  }
  const dirSize = dir.reduce((n, p) => n + p.length, 0), end = new DataView(new ArrayBuffer(22));
  [[0, 0x06054b50, 4], [4, 0, 2], [6, 0, 2], [8, files.length, 2], [10, files.length, 2], [12, dirSize, 4], [16, offset, 4], [20, 0, 2]]
    .forEach(([o, v, n]) => (n === 4 ? end.setUint32(o, v, true) : end.setUint16(o, v, true)));
  return new Blob([...parts, ...dir, new Uint8Array(end.buffer)], { type: 'application/zip' });
}

// PDF: je Bild eine Seite in Endformat + Beschnitt; TrimBox/BleedBox sagen der Druckerei, wo geschnitten wird
export function pdf(images, trimW = TRIM_W, trimH = TRIM_H, bleed = BLEED) {
  const pt = (mm) => (mm * 72 / 25.4).toFixed(2), enc = new TextEncoder();
  const PW = pt(trimW + 2 * bleed), PH = pt(trimH + 2 * bleed), b = pt(bleed), tw = pt(trimW + bleed), th = pt(trimH + bleed);
  const parts = [], offsets = [];
  let size = 0;
  const add = (x) => { const d = typeof x === 'string' ? enc.encode(x) : x; parts.push(d); size += d.length; };
  const obj = (n, body) => { offsets[n] = size; add(`${n} 0 obj\n`); body(); add('\nendobj\n'); };
  add('%PDF-1.4\n%âãÏÓ\n');
  obj(1, () => add('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => add(`<< /Type /Pages /Kids [${images.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}] /Count ${images.length} >>`));
  images.forEach((im, i) => {
    const p = 3 + i * 3, draw = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
    obj(p, () => add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /BleedBox [0 0 ${PW} ${PH}] /TrimBox [${b} ${b} ${tw} ${th}] /Resources << /XObject << /Im0 ${p + 2} 0 R >> >> /Contents ${p + 1} 0 R >>`));
    obj(p + 1, () => add(`<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`));
    obj(p + 2, () => { add(`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.data.length} >>\nstream\n`); add(im.data); add('\nendstream'); });
  });
  const count = 3 + images.length * 3, xref = size;
  add(`xref\n0 ${count}\n0000000000 65535 f \n${offsets.slice(1).map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${count} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}

const README = `Alltag-Flyer, A6 doppelseitig

Endformat: 105 x 148 mm (A6), Hochformat
Dateien mit 3 mm Beschnitt auf jeder Seite (111 x 154 mm), 300 dpi

alltag-flyer-vorne.jpg und alltag-flyer-hinten.jpg
  Fuer Fotodruck oder Postkarten-Editor (z. B. dm): Vorderseite und Rueckseite einzeln hochladen.
  Falls der Editor kein Beschnittformat kennt: Bild auf A6 einpassen, der Rand darf abgeschnitten werden.

alltag-flyer-A6-druck.pdf
  Fuer Online-Druckereien: Seite 1 = vorne, Seite 2 = hinten, Endformat A6 mit 3 mm Beschnitt.
`;

// Vorder- und Rückseite zeichnen → { zip, front, back } (front/back = Vorschaubilder)
export async function flyerA6(info) {
  const icon = new Image();
  icon.src = '/icon.svg';
  await icon.decode();
  try { // Hausschrift laden, bevor gezeichnet wird; ohne sie zeichnet der Browser mit der Systemschrift
    document.fonts.add(await new FontFace('Figtree', 'url(/figtree.woff2)', { weight: '300 900' }).load());
  } catch { /* Systemschrift */ }
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d'), out = {}, images = [];
  for (const [side, draw] of [['front', front], ['back', back]]) {
    draw(g, icon, info);
    out[side] = canvas.toDataURL('image/jpeg', 0.75);
    const blob = await new Promise((ok) => canvas.toBlob(ok, 'image/jpeg', 0.92));
    images.push({ data: new Uint8Array(await blob.arrayBuffer()), w: W, h: H });
  }
  out.zip = zip([
    { name: 'alltag-flyer-vorne.jpg', data: images[0].data },
    { name: 'alltag-flyer-hinten.jpg', data: images[1].data },
    { name: 'alltag-flyer-A6-druck.pdf', data: new Uint8Array(await pdf(images).arrayBuffer()) },
    { name: 'LIESMICH.txt', data: new TextEncoder().encode(README) },
  ]);
  return out;
}
