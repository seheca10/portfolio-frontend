// Genera la serie «Registro continuo» (public/casos/*.svg).
// Uso: node docs/arte/generar.mjs
import { writeFileSync, mkdirSync } from 'node:fs'

const W = 1600
const H = 1000
const C = {
  papel: '#FBFBF7',
  banda: '#E2EDDD',
  pauta: '#B7D0BA',
  tinta: '#1C2868',
  sello: '#C4372C',
}
const MONO = `font-family="'IBM Plex Mono', Consolas, 'Courier New', monospace"`

// PRNG determinista (mulberry32) para que cada pieza sea reproducible
function rng(seed) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const f = (n) => Math.round(n * 10) / 10

// Hoja de papel continuo: bandas, perforaciones y línea de corte
function hoja(contenido, folio) {
  const bandas = []
  for (let y = 0; y < H; y += 80) bandas.push(`<rect x="70" y="${y}" width="${W - 140}" height="40" fill="${C.banda}" opacity=".55"/>`)
  const agujeros = []
  for (let y = 26; y < H; y += 40) {
    agujeros.push(`<circle cx="35" cy="${y}" r="7.5" fill="none" stroke="${C.pauta}" stroke-width="1.4"/>`)
    agujeros.push(`<circle cx="${W - 35}" cy="${y}" r="7.5" fill="none" stroke="${C.pauta}" stroke-width="1.4"/>`)
  }
  const perforacion = `<line x1="70" y1="0" x2="70" y2="${H}" stroke="${C.pauta}" stroke-width="1" stroke-dasharray="2 5"/><line x1="${W - 70}" y1="0" x2="${W - 70}" y2="${H}" stroke="${C.pauta}" stroke-width="1" stroke-dasharray="2 5"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="${C.papel}"/>
${bandas.join('')}
${perforacion}
${agujeros.join('')}
${contenido}
<text x="${W - 110}" y="${H - 44}" ${MONO} font-size="15" fill="${C.tinta}" opacity=".7" text-anchor="end" letter-spacing="1">${folio}</text>
</svg>`
}

/* ---------- 1. Inventario: plano de un apartamento llenado marca por marca ---------- */
function inventarios() {
  const r = rng(147)
  const ox = 230
  const oy = 150
  // Habitaciones del plano [x, y, w, h]
  const rooms = [
    { x: 0, y: 0, w: 520, h: 380, n: 'sala' },
    { x: 520, y: 0, w: 300, h: 230, n: 'cocina' },
    { x: 820, y: 0, w: 320, h: 380, n: 'hab1' },
    { x: 520, y: 230, w: 300, h: 150, n: 'ropas' },
    { x: 0, y: 380, w: 380, h: 300, n: 'hab2' },
    { x: 380, y: 380, w: 260, h: 300, n: 'bano', novedad: true },
    { x: 640, y: 380, w: 500, h: 300, n: 'estudio' },
  ]
  let s = ''
  // Marcas de revisión acumuladas dentro de cada espacio
  rooms.forEach((rm, i) => {
    const pad = 34
    const step = 22
    let k = 0
    for (let y = rm.y + pad; y < rm.y + rm.h - pad + 1; y += step) {
      for (let x = rm.x + pad; x < rm.x + rm.w - pad + 1; x += step) {
        k++
        const cx = ox + x
        const cy = oy + y
        const jitter = (r() - 0.5) * 1.2
        if (rm.novedad && k % 7 === 3) {
          s += `<path d="M${f(cx - 4)} ${f(cy - 4)}l8 8M${f(cx + 4)} ${f(cy - 4)}l-8 8" stroke="${C.sello}" stroke-width="1.6" stroke-linecap="round"/>`
        } else {
          s += `<path d="M${f(cx - 4)} ${f(cy + jitter)}l3 3.4 5.4-7" fill="none" stroke="${C.tinta}" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" opacity="${f(0.55 + r() * 0.35)}"/>`
        }
      }
    }
    // Índice del espacio, como referencia de plano
    s += `<text x="${ox + rm.x + 12}" y="${oy + rm.y + 22}" ${MONO} font-size="12" fill="${C.tinta}" opacity=".55">${String(i + 1).padStart(2, '0')}</text>`
  })
  // Muros: trazo doble, con vanos de puerta
  rooms.forEach((rm) => {
    s += `<rect x="${ox + rm.x}" y="${oy + rm.y}" width="${rm.w}" height="${rm.h}" fill="none" stroke="${C.tinta}" stroke-width="2.4"/>`
  })
  s += `<rect x="${ox - 8}" y="${oy - 8}" width="${1140 + 16}" height="${680 + 16}" fill="none" stroke="${C.tinta}" stroke-width="1"/>`
  // Vanos de puerta (se tapan con papel) y arcos de apertura
  const puertas = [
    [520, 120, 'v'], [820, 150, 'v'], [200, 380, 'h'], [480, 380, 'h'], [700, 380, 'h'], [620, 230, 'h'],
  ]
  puertas.forEach(([x, y, o]) => {
    if (o === 'v') {
      s += `<rect x="${ox + x - 3}" y="${oy + y}" width="6" height="56" fill="${C.papel}"/><path d="M${ox + x} ${oy + y}a56 56 0 0 1 56 56" fill="none" stroke="${C.tinta}" stroke-width=".9" opacity=".6"/>`
    } else {
      s += `<rect x="${ox + x}" y="${oy + y - 3}" width="56" height="6" fill="${C.papel}"/><path d="M${ox + x} ${oy + y}a56 56 0 0 0 56 56" fill="none" stroke="${C.tinta}" stroke-width=".9" opacity=".6"/>`
    }
  })
  // La novedad: una grieta en el baño, anotada con el único rojo de la pieza
  const gx = ox + 520
  const gy = oy + 430
  s += `<path d="M${gx} ${gy}l-14 26 10 8-16 30 9 6-12 34" fill="none" stroke="${C.sello}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
  s += `<circle cx="${gx - 12}" cy="${gy + 56}" r="62" fill="none" stroke="${C.sello}" stroke-width="1.6" stroke-dasharray="4 5"/>`
  // Firma al pie
  s += `<path d="M1160 892c18-30 30-42 36-36s-12 38-3 41 22-46 34-43-6 34 6 34 15-25 27-25 3 22 15 19 12-16 24-13 30 12 62 3" fill="none" stroke="${C.tinta}" stroke-width="2" stroke-linecap="round"/>`
  s += `<line x1="1150" y1="910" x2="1420" y2="910" stroke="${C.tinta}" stroke-width="1" opacity=".5"/>`
  return hoja(s, 'ACTA 0147')
}

/* ---------- 2. Terreno: curvas de nivel y la ruta del vendedor ---------- */
function terreno() {
  const r = rng(5075)
  // Tres cumbres: la cordillera alrededor de la ciudad
  const picos = [
    { x: 470, y: 420, a: 1 },
    { x: 1090, y: 330, a: 0.85 },
    { x: 860, y: 760, a: 0.7 },
  ]
  const alt = (x, y) =>
    picos.reduce((acc, p) => acc + p.a * Math.exp(-((x - p.x) ** 2 + (y - p.y) ** 2) / (2 * 190 ** 2)), 0) +
    0.05 * Math.sin(x / 70) * Math.cos(y / 90)
  // Marching squares sobre la función de altura
  const cell = 8
  const niveles = Array.from({ length: 16 }, (_, i) => 0.08 + i * 0.058)
  let lineas = ''
  const x0 = 90
  const x1 = W - 90
  const y0 = 40
  const y1 = H - 40
  niveles.forEach((lv, li) => {
    let d = ''
    for (let y = y0; y < y1; y += cell) {
      for (let x = x0; x < x1; x += cell) {
        const a = alt(x, y)
        const b = alt(x + cell, y)
        const c = alt(x + cell, y + cell)
        const e = alt(x, y + cell)
        const idx = (a > lv ? 8 : 0) | (b > lv ? 4 : 0) | (c > lv ? 2 : 0) | (e > lv ? 1 : 0)
        if (idx === 0 || idx === 15) continue
        const lerp = (p, q, vp, vq) => p + ((lv - vp) / (vq - vp)) * (q - p)
        const top = [lerp(x, x + cell, a, b), y]
        const right = [x + cell, lerp(y, y + cell, b, c)]
        const bottom = [lerp(x, x + cell, e, c), y + cell]
        const left = [x, lerp(y, y + cell, a, e)]
        const seg = {
          1: [left, bottom], 2: [bottom, right], 3: [left, right], 4: [top, right], 5: [left, bottom, top, right],
          6: [top, bottom], 7: [left, top], 8: [left, top], 9: [top, bottom], 10: [left, bottom, top, right],
          11: [top, right], 12: [left, right], 13: [bottom, right], 14: [left, bottom],
        }[idx]
        for (let k = 0; k < seg.length; k += 2) d += `M${f(seg[k][0])} ${f(seg[k][1])}L${f(seg[k + 1][0])} ${f(seg[k + 1][1])}`
      }
    }
    const fuerte = li % 4 === 3
    lineas += `<path d="${d}" fill="none" stroke="${fuerte ? C.tinta : C.pauta}" stroke-width="${fuerte ? 1 : 1.1}" opacity="${fuerte ? 0.35 : 0.95}" stroke-linecap="round"/>`
  })
  // Ruta del día: visitas por los valles
  const visitas = [
    [190, 820], [300, 700], [250, 560], [330, 240], [560, 170], [720, 300], [760, 470],
    [640, 600], [560, 840], [760, 900], [1010, 600], [1240, 560], [1330, 760], [1420, 880],
  ]
  let ruta = `<path d="M${visitas.map((p) => p.join(' ')).join('L')}" fill="none" stroke="${C.tinta}" stroke-width="2" stroke-dasharray="1 9" stroke-linecap="round"/>`
  visitas.forEach(([x, y], i) => {
    const venta = r() > 0.35
    ruta += `<circle cx="${x}" cy="${y}" r="11" fill="${C.papel}" stroke="${C.tinta}" stroke-width="2"/>`
    if (venta) ruta += `<circle cx="${x}" cy="${y}" r="5" fill="${C.tinta}"/>`
    ruta += `<text x="${x + 18}" y="${y + 5}" ${MONO} font-size="12" fill="${C.tinta}" opacity=".6">${String(i + 1).padStart(2, '0')}</text>`
  })
  // Una visita cuya ubicación no coincide con la del cliente: la única marca roja
  const [vx, vy] = visitas[10]
  const [cx, cy] = [vx + 92, vy - 70]
  ruta += `<line x1="${vx}" y1="${vy}" x2="${cx}" y2="${cy}" stroke="${C.sello}" stroke-width="1.6" stroke-dasharray="5 5"/>`
  ruta += `<path d="M${cx - 9} ${cy - 9}l18 18M${cx + 9} ${cy - 9}l-18 18" stroke="${C.sello}" stroke-width="2.4" stroke-linecap="round"/>`
  ruta += `<circle cx="${vx}" cy="${vy}" r="22" fill="none" stroke="${C.sello}" stroke-width="1.4"/>`
  return hoja(lineas + ruta, '5°04′N 75°31′W')
}

/* ---------- 3. E-commerce: libro de despachos que dibuja un país largo ---------- */
function ecommerce() {
  const r = rng(3345)
  const cols = 58
  const rows = 26
  const size = 17
  const gap = 6
  const gx = (W - (cols * size + (cols - 1) * gap)) / 2
  const gy = (H - (rows * size + (rows - 1) * gap)) / 2 - 10
  // Una franja larga y angosta, acostada: el país de los pedidos
  const centro = (c) => rows / 2 - 0.5 + Math.sin(c / 11) * 1.6
  const ancho = (c) => 1.25 + Math.sin((c / cols) * Math.PI) * 0.9
  const santiago = { c: 21, row: Math.round(centro(21)) }
  let s = ''
  for (let c = 0; c < cols; c++) {
    for (let row = 0; row < rows; row++) {
      const x = gx + c * (size + gap)
      const y = gy + row * (size + gap)
      // Hacia el sur la franja se deshace en islas
      const sur = c > cols - 13
      const dentro = Math.abs(row - centro(c)) <= ancho(c) + (sur ? 0.8 : 0) && (!sur || r() > 0.42 + (c - (cols - 13)) * 0.025)
      if (c === santiago.c && row === santiago.row) continue
      if (dentro) {
        const v = r()
        if (v < 0.62) s += `<rect x="${f(x)}" y="${f(y)}" width="${size}" height="${size}" rx="1.5" fill="${C.tinta}"/>`
        else if (v < 0.86) s += `<rect x="${f(x + 0.75)}" y="${f(y + 0.75)}" width="${size - 1.5}" height="${size - 1.5}" rx="1.5" fill="${C.banda}" stroke="${C.tinta}" stroke-width="1.5"/>`
        else s += `<rect x="${f(x + 0.75)}" y="${f(y + 0.75)}" width="${size - 1.5}" height="${size - 1.5}" rx="1.5" fill="none" stroke="${C.tinta}" stroke-width="1.5"/>`
      } else {
        s += `<rect x="${f(x + 0.6)}" y="${f(y + 0.6)}" width="${size - 1.2}" height="${size - 1.2}" rx="1.5" fill="none" stroke="${C.pauta}" stroke-width="1.2"/>`
      }
    }
  }
  // Santiago: el único sello rojo de la pieza
  const sx = gx + santiago.c * (size + gap) + size / 2
  const sy = gy + santiago.row * (size + gap) + size / 2
  s += `<circle cx="${f(sx)}" cy="${f(sy)}" r="9" fill="${C.sello}"/>`
  s += `<circle cx="${f(sx)}" cy="${f(sy)}" r="26" fill="none" stroke="${C.sello}" stroke-width="1.6"/>`
  s += `<circle cx="${f(sx)}" cy="${f(sy)}" r="40" fill="none" stroke="${C.sello}" stroke-width="1" opacity=".5"/>`
  // Reglas de conteo: una marca cada cinco columnas
  for (let c = 0; c <= cols; c += 5) {
    const x = gx + c * (size + gap) - gap / 2
    s += `<line x1="${f(x)}" y1="${f(gy - 26)}" x2="${f(x)}" y2="${f(gy - 14)}" stroke="${C.tinta}" stroke-width="1" opacity=".5"/>`
  }
  return hoja(s, '33°27′S 70°40′W')
}

mkdirSync('public/casos', { recursive: true })
writeFileSync('public/casos/inventarios.svg', inventarios())
writeFileSync('public/casos/terreno.svg', terreno())
writeFileSync('public/casos/ecommerce.svg', ecommerce())
console.log('Serie «Registro continuo» generada en public/casos/')
