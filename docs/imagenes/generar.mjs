// Ilustraciones del sitio (public/img/*.svg), con la paleta editorial.
// Uso: node docs/imagenes/generar.mjs
import { writeFileSync, mkdirSync } from 'node:fs'

const W = 1600
const H = 1000
const C = {
  paper: '#f3f0e8',
  paper2: '#ebe6da',
  white: '#fffdf8',
  ink: '#121110',
  ink2: '#2b2925',
  stone: '#6f6a60',
  line: '#d8d1c2',
  accent: '#ff4a1c',
  accentInk: '#d93a10',
  accentSoft: '#ff8a66',
}
const FONT = `font-family="Inter, 'Segoe UI', Arial, sans-serif"`

const svg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${body}</svg>`

// Retícula como la del bloque de la foto del inicio
function grid(color, opacity, step = 64) {
  let d = ''
  for (let x = step; x < W; x += step) d += `M${x} 0V${H}`
  for (let y = step; y < H; y += step) d += `M0 ${y}H${W}`
  return `<path d="${d}" stroke="${color}" stroke-opacity="${opacity}" stroke-width="1.5" fill="none"/>`
}

// Sombra dura desplazada, estilo afiche
const sombra = (inner, dx = 18, dy = 22, op = 0.22) =>
  `<g transform="translate(${dx} ${dy})" opacity="${op}">${inner.replace(/fill="[^"]*"/g, `fill="${C.ink}"`).replace(/stroke="[^"]*"/g, 'stroke="none"')}</g>`

function telefono({ x, y, w, h, rot = 0, pantalla }) {
  const cuerpo = `<rect x="0" y="0" width="${w}" height="${h}" rx="56" fill="${C.ink}"/>`
  return `<g transform="translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})">
    ${sombra(cuerpo, 26, 30, 0.28)}
    ${cuerpo}
    <rect x="16" y="16" width="${w - 32}" height="${h - 32}" rx="42" fill="${C.white}"/>
    <rect x="${w / 2 - 52}" y="30" width="104" height="26" rx="13" fill="${C.ink}"/>
    <g transform="translate(16 16)">${pantalla(w - 32, h - 32)}</g>
  </g>`
}

const check = (cx, cy, r, bg, fg) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${bg}"/><path d="M${cx - r * 0.42} ${cy + r * 0.02}l${r * 0.3} ${r * 0.3} ${r * 0.56}-${r * 0.62}" fill="none" stroke="${fg}" stroke-width="${r * 0.22}" stroke-linecap="round" stroke-linejoin="round"/>`

const texto = (x, y, t, { size = 22, weight = 500, fill = C.ink, anchor = 'start' } = {}) =>
  `<text x="${x}" y="${y}" ${FONT} font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${t}</text>`

/* ---------- 1. Inventarios de propiedades ---------- */
function inventarios() {
  // Edificios
  let edificio = `<rect x="150" y="250" width="560" height="760" fill="${C.accentInk}"/>`
  edificio += `<rect x="150" y="222" width="560" height="28" fill="${C.ink}" opacity=".85"/>`
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 4; c++) {
      const lit = (r * 4 + c) % 5 === 1 || (r === 3 && c === 2)
      edificio += `<rect x="${200 + c * 122}" y="${300 + r * 120}" width="84" height="82" rx="6" fill="${lit ? C.paper : C.accent}"/>`
      edificio += `<rect x="${200 + c * 122}" y="${377 + r * 120}" width="84" height="8" fill="${C.ink}" opacity=".25"/>`
    }
  }
  const torre2 = `<rect x="710" y="470" width="250" height="540" fill="#b9300b"/>` +
    Array.from({ length: 4 }, (_, r) => [0, 1].map((c) => `<rect x="${752 + c * 96}" y="${520 + r * 120}" width="62" height="80" rx="6" fill="${C.accentInk}"/>`).join('')).join('')

  const espacios = [
    ['Sala comedor', true],
    ['Cocina', true],
    ['Baño principal', false],
    ['Habitación 1', true],
    ['Habitación 2', true],
  ]
  const pantalla = (w) => {
    let s = texto(36, 104, 'Acta de entrega', { size: 30, weight: 700 })
    s += texto(36, 138, 'Apto 302, Torre B', { size: 20, fill: C.stone })
    s += `<rect x="36" y="162" width="${w - 72}" height="2" fill="${C.line}"/>`
    espacios.forEach(([n, ok], i) => {
      const y = 214 + i * 74
      s += ok ? check(58, y, 18, C.ink, C.white) : `<circle cx="58" cy="${y}" r="18" fill="${C.accent}"/><rect x="55.5" y="${y - 10}" width="5" height="12" rx="2.5" fill="${C.white}"/><circle cx="58" cy="${y + 8}" r="3" fill="${C.white}"/>`
      s += texto(92, y + 8, n, { size: 22, weight: 500 })
      const chip = ok ? 'Bien' : 'Novedad'
      const cw = ok ? 62 : 98
      s += `<rect x="${w - 36 - cw}" y="${y - 17}" width="${cw}" height="34" rx="17" fill="${ok ? C.paper2 : C.accent}"/>`
      s += texto(w - 36 - cw / 2, y + 7, chip, { size: 17, weight: 600, fill: ok ? C.ink2 : C.white, anchor: 'middle' })
      if (i < espacios.length - 1) s += `<rect x="36" y="${y + 36}" width="${w - 72}" height="1.5" fill="${C.line}"/>`
    })
    // Firma
    s += `<rect x="36" y="590" width="${w - 72}" height="112" rx="18" fill="${C.paper}"/>`
    s += `<path d="M66 668c14-26 26-38 32-32s-10 34-2 36 20-40 30-38-6 30 6 30 14-22 24-22 2 20 14 18 10-14 22-12 28 10 56 4" fill="none" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round"/>`
    s += texto(w - 56, 622, 'Firmado', { size: 17, weight: 600, fill: C.accentInk, anchor: 'end' })
    // Botón
    s += `<rect x="36" y="726" width="${w - 72}" height="62" rx="31" fill="${C.ink}"/>`
    s += texto(w / 2, 765, 'Descargar PDF', { size: 21, weight: 600, fill: C.white, anchor: 'middle' })
    return s
  }

  const pdf = `<g transform="translate(690 650) rotate(-7)">
    ${sombra(`<rect width="190" height="230" rx="20" fill="x"/>`, 14, 16, 0.25)}
    <rect width="190" height="230" rx="20" fill="${C.white}"/>
    <rect x="24" y="26" width="72" height="40" rx="8" fill="${C.accent}"/>
    ${texto(60, 54, 'PDF', { size: 20, weight: 800, fill: C.white, anchor: 'middle' })}
    ${[92, 118, 144, 170].map((y, i) => `<rect x="24" y="${y}" width="${i === 3 ? 90 : 142}" height="10" rx="5" fill="${C.line}"/>`).join('')}
    ${check(150, 190, 18, C.ink, C.white)}
  </g>`

  return svg(`<rect width="${W}" height="${H}" fill="${C.accent}"/>${grid('#ffffff', 0.2)}
    ${edificio}${torre2}
    ${telefono({ x: 930, y: 70, w: 440, h: 860, rot: -5, pantalla })}
    ${pdf}`)
}

/* ---------- 2. Vendedores en terreno ---------- */
function terreno() {
  const sol = `<circle cx="1210" cy="300" r="160" fill="${C.accent}"/>`
  const capa = (d, fill) => `<path d="${d}" fill="${fill}"/>`
  const fondo = capa('M0 560C160 470 260 400 380 430S600 300 760 360 1000 250 1140 330 1400 280 1600 360V1000H0Z', '#2b2925')
  const medio = capa('M0 680C140 600 300 540 460 590S720 470 900 540 1180 470 1340 540 1520 520 1600 560V1000H0Z', '#3b3833')
  const frente = capa('M0 800C200 720 380 700 560 740S880 660 1080 720 1400 690 1600 740V1000H0Z', '#ddd4c2')

  const ruta = [
    [130, 900], [290, 820], [470, 862], [640, 790], [820, 846], [1000, 772], [1180, 830], [1370, 776],
  ]
  const d = ruta.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join('')
  let r = `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-dasharray="2 18" stroke-linecap="round"/>`
  const pin = (x, y, fill, s = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-16-20-26-34-26-48A26 26 0 1 1 26-48C26-34 16-20 0 0Z" fill="${fill}"/><circle cy="-48" r="10" fill="${C.paper}"/></g>`
  ruta.forEach(([x, y], i) => {
    if (i === ruta.length - 1) return
    r += `<circle cx="${x}" cy="${y}" r="9" fill="${C.ink}"/>`
  })
  r += pin(640, 790, C.accent, 1.15) + pin(1000, 772, C.accent, 1.15) + pin(1370, 776, C.ink, 1.35)

  // Tarjeta de visita registrada
  const tarjeta = `<g transform="translate(150 150)">
    ${sombra(`<rect width="470" height="230" rx="28" fill="x"/>`, 16, 18, 0.5)}
    <rect width="470" height="230" rx="28" fill="${C.white}"/>
    ${texto(36, 64, 'Visita 08', { size: 30, weight: 700 })}
    ${texto(434, 64, '10:42 a. m.', { size: 20, fill: C.stone, anchor: 'end' })}
    ${check(54, 118, 18, C.accent, C.white)}
    ${texto(88, 126, 'Ubicación verificada', { size: 22, weight: 500 })}
    ${check(54, 170, 18, C.ink, C.white)}
    ${texto(88, 178, 'Pedido registrado', { size: 22, weight: 500 })}
  </g>`

  return svg(`<rect width="${W}" height="${H}" fill="${C.ink}"/>${grid('#ffffff', 0.05)}
    ${sol}${fondo}${medio}${frente}${r}${tarjeta}`)
}

/* ---------- 3. App de e-commerce ---------- */
function ecommerce() {
  const producto = (tipo) => {
    if (tipo === 0) return `<rect x="-22" y="-40" width="44" height="78" rx="12" fill="${C.ink}"/><rect x="-12" y="-62" width="24" height="24" rx="4" fill="${C.accent}"/>`
    if (tipo === 1) return `<rect x="-38" y="-18" width="76" height="54" rx="12" fill="${C.accent}"/><rect x="-42" y="-34" width="84" height="20" rx="8" fill="${C.ink}"/>`
    if (tipo === 2) return `<rect x="-16" y="-6" width="32" height="46" rx="5" fill="${C.ink}"/><path d="M-12 -6V-36Q0 -60 12 -44V-6Z" fill="${C.accent}"/>`
    return `<rect x="-34" y="-36" width="68" height="74" rx="8" fill="${C.ink}"/><rect x="-34" y="-8" width="68" height="14" fill="${C.accent}"/>`
  }
  const pantalla = (w) => {
    let s = texto(34, 104, 'Tienda', { size: 32, weight: 700 })
    s += `<circle cx="${w - 60}" cy="94" r="24" fill="${C.paper2}"/><path d="M${w - 72} 86h4l4 16h16l3-11h-21" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="${w - 44}" cy="74" r="11" fill="${C.accent}"/>`
    s += `<rect x="34" y="134" width="120" height="44" rx="22" fill="${C.ink}"/>${texto(94, 163, 'Al detal', { size: 18, weight: 600, fill: C.white, anchor: 'middle' })}`
    s += `<rect x="166" y="134" width="150" height="44" rx="22" fill="none" stroke="${C.ink}" stroke-width="2"/>${texto(241, 163, 'Por mayor', { size: 18, weight: 600, anchor: 'middle' })}`
    const cw = (w - 34 * 2 - 20) / 2
    ;[0, 1, 2, 3].forEach((t, i) => {
      const x = 34 + (i % 2) * (cw + 20)
      const y = 206 + Math.floor(i / 2) * 250
      s += `<rect x="${x}" y="${y}" width="${cw}" height="230" rx="22" fill="${C.paper2}"/>`
      s += `<g transform="translate(${x + cw / 2} ${y + 88})">${producto(t)}</g>`
      s += `<rect x="${x + 18}" y="${y + 164}" width="${cw * 0.62}" height="12" rx="6" fill="${C.ink2}" opacity=".75"/>`
      s += `<rect x="${x + 18}" y="${y + 190}" width="${cw * 0.36}" height="14" rx="7" fill="${C.accent}"/>`
    })
    s += `<rect x="34" y="728" width="${w - 68}" height="62" rx="31" fill="${C.accent}"/>`
    s += texto(w / 2, 767, 'Agregar al carrito', { size: 21, weight: 600, fill: C.white, anchor: 'middle' })
    return s
  }

  // Cajas apiladas, listas para despacho
  const caja = (x, y, w, h, etiqueta) => {
    const top = 34
    let s = `<path d="M${x} ${y}l${top} -${top}h${w}l-${top} ${top}Z" fill="${C.accentSoft}"/>`
    s += `<path d="M${x + w} ${y}l${top} -${top}v${h}l-${top} ${top}Z" fill="${C.accentInk}"/>`
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.accent}"/>`
    s += `<rect x="${x + w / 2 - 14}" y="${y}" width="28" height="${h}" fill="${C.ink}" opacity=".18"/>`
    if (etiqueta) {
      s += `<rect x="${x + 26}" y="${y + h - 96}" width="130" height="72" rx="8" fill="${C.white}"/>`
      s += Array.from({ length: 11 }, (_, i) => `<rect x="${x + 40 + i * 9}" y="${y + h - 82}" width="${i % 3 ? 3 : 6}" height="30" fill="${C.ink}"/>`).join('')
      s += `<rect x="${x + 40}" y="${y + h - 44}" width="80" height="8" rx="4" fill="${C.line}"/>`
    }
    return s
  }
  const cajas = `<g>
    ${sombra(`<rect x="900" y="660" width="560" height="260" fill="x"/>`, 22, 20, 0.12)}
    ${caja(900, 660, 300, 260, true)}${caja(1234, 700, 220, 220, false)}${caja(1000, 430, 250, 230, true)}
  </g>`
  const arco = `<path d="M700 360C820 220 1020 220 1110 330" fill="none" stroke="${C.ink}" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round"/>
    <g transform="translate(1110 330)"><path d="M0 0C-14-18-22-30-22-42A22 22 0 1 1 22-42C22-30 14-18 0 0Z" fill="${C.ink}"/><circle cy="-42" r="8" fill="${C.paper2}"/></g>
    ${texto(1150, 290, 'Santiago', { size: 26, weight: 700, fill: C.ink })}`

  return svg(`<rect width="${W}" height="${H}" fill="${C.paper2}"/>${grid(C.ink, 0.06)}
    ${cajas}${arco}
    ${telefono({ x: 250, y: 80, w: 430, h: 860, rot: 4, pantalla })}`)
}

/* ---------- 4. Portada del artículo: del papel al sistema ---------- */
function portada() {
  const hoja = (x, y, rot, lineas, marca) => {
    const base = `<rect width="330" height="430" rx="10" fill="x"/>`
    let s = `<g transform="translate(${x} ${y}) rotate(${rot} 165 215)">${sombra(base, 14, 16, 0.14)}<rect width="330" height="430" rx="10" fill="${C.white}"/>`
    if (lineas) {
      s += `<rect x="34" y="40" width="150" height="16" rx="8" fill="${C.ink2}"/>`
      for (let i = 0; i < 9; i++) s += `<rect x="34" y="${92 + i * 32}" width="${[262, 230, 250, 200, 262, 180, 240, 210, 150][i]}" height="8" rx="4" fill="${C.line}"/>`
    }
    if (marca) s += `<ellipse cx="200" cy="252" rx="92" ry="34" fill="none" stroke="${C.accent}" stroke-width="5" transform="rotate(-6 200 252)"/><path d="M60 380c30-14 50 8 80-4s40-10 70 2" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>`
    return s + '</g>'
  }
  const papeles = hoja(110, 330, -11, false, false) + hoja(170, 280, -4, true, false) + hoja(230, 250, 5, true, true)

  const flecha = `<g transform="translate(700 500)"><rect x="0" y="-14" width="150" height="28" rx="14" fill="${C.ink}"/><path d="M130 -50L200 0L130 50Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="12" stroke-linejoin="round"/></g>`

  const tablero = `<g transform="translate(960 200)">
    ${sombra(`<rect width="540" height="600" rx="34" fill="x"/>`, 22, 24, 0.22)}
    <rect width="540" height="600" rx="34" fill="${C.ink}"/>
    <circle cx="44" cy="44" r="9" fill="${C.accent}"/><circle cx="74" cy="44" r="9" fill="#4a463f"/><circle cx="104" cy="44" r="9" fill="#4a463f"/>
    <rect x="40" y="90" width="220" height="120" rx="20" fill="#2b2925"/>
    <rect x="280" y="90" width="220" height="120" rx="20" fill="#2b2925"/>
    <rect x="64" y="118" width="90" height="14" rx="7" fill="#6f6a60"/><rect x="64" y="148" width="140" height="34" rx="10" fill="${C.paper}"/>
    <rect x="304" y="118" width="90" height="14" rx="7" fill="#6f6a60"/><rect x="304" y="148" width="110" height="34" rx="10" fill="${C.accent}"/>
    <rect x="40" y="234" width="460" height="320" rx="20" fill="#2b2925"/>
    ${[90, 130, 120, 175, 160, 215, 250].map((h, i) => `<rect x="${78 + i * 60}" y="${520 - h}" width="34" height="${h}" rx="8" fill="${i === 6 ? C.accent : C.paper}" opacity="${i === 6 ? 1 : 0.85}"/>`).join('')}
  </g>`

  return svg(`<rect width="${W}" height="${H}" fill="${C.paper}"/>${grid(C.ink, 0.05)}
    <circle cx="640" cy="210" r="96" fill="${C.accent}"/>
    ${papeles}${flecha}${tablero}`)
}

/* ---------- 5. Facilcita: agenda en línea ---------- */
function facilcita() {
  const profes = [
    { n: 'Carlos', c: C.ink },
    { n: 'Valentina', c: C.accent },
    { n: 'Laura', c: C.stone },
  ]
  const x0 = 110
  const y0 = 120
  const pw = 1010
  const ph = 700
  let cal = sombra(`<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" rx="30" fill="x"/>`, 18, 22, 0.16)
  cal += `<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" rx="30" fill="${C.white}"/>`
  cal += texto(x0 + 44, y0 + 70, 'Calendario', { size: 34, weight: 700 })
  cal += texto(x0 + 44, y0 + 106, 'Jueves, citas de hoy', { size: 20, fill: C.stone })
  ;['Día', 'Semana', 'Mes'].forEach((t, i) => {
    const bx = x0 + pw - 400 + i * 110
    cal += `<rect x="${bx}" y="${y0 + 46}" width="96" height="40" rx="20" fill="${i === 0 ? C.ink : C.paper2}"/>`
    cal += texto(bx + 48, y0 + 72, t, { size: 17, weight: 600, fill: i === 0 ? C.white : C.ink2, anchor: 'middle' })
  })
  const gx = x0 + 120
  const gy = y0 + 220
  const colW = (pw - 160) / 3
  const rowH = 92
  profes.forEach((p, i) => {
    const cx = gx + i * colW
    cal += `<circle cx="${cx + 30}" cy="${gy - 54}" r="22" fill="${p.c}"/>`
    cal += texto(cx + 30, gy - 47, p.n[0], { size: 20, weight: 700, fill: C.white, anchor: 'middle' })
    cal += texto(cx + 64, gy - 46, p.n, { size: 22, weight: 600 })
  })
  ;['09:00', '10:00', '11:00', '12:00', '13:00'].forEach((h, r) => {
    const y = gy + r * rowH
    cal += `<rect x="${x0 + 30}" y="${y}" width="${pw - 60}" height="1.5" fill="${C.line}"/>`
    cal += texto(x0 + 44, y + 30, h, { size: 18, fill: C.stone })
  })
  // [columna, fila de inicio, duración en filas, estilo, servicio]
  const citas = [
    [0, 0, 1, 'ink', 'Corte + barba'],
    [0, 1.5, 1, 'soft', 'Corte'],
    [0, 3, 1, 'ink', 'Barba'],
    [1, 0.5, 1, 'accent', 'Limpieza facial'],
    [1, 2, 1.5, 'line', 'Espacio libre'],
    [2, 0, 1, 'soft', 'Consulta'],
    [2, 1.5, 1, 'ink', 'Valoración'],
    [2, 3, 1, 'accent', 'Control'],
  ]
  citas.forEach(([col, r0, dur, est, serv]) => {
    const x = gx + col * colW + 6
    const y = gy + r0 * rowH + 8
    const w = colW - 24
    const h = dur * rowH - 16
    const fill = { ink: C.ink, accent: C.accent, soft: C.accentSoft }[est]
    const fg = est === 'soft' ? C.ink : C.white
    if (est === 'line') {
      cal += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="none" stroke="${C.stone}" stroke-width="2" stroke-dasharray="8 8"/>`
      cal += texto(x + 20, y + 34, serv, { size: 19, weight: 600, fill: C.stone })
    } else {
      cal += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${fill}"/>`
      cal += texto(x + 20, y + 34, serv, { size: 19, weight: 600, fill: fg })
      cal += `<rect x="${x + 20}" y="${y + 50}" width="${w * 0.42}" height="9" rx="4.5" fill="${fg}" opacity=".45"/>`
    }
  })

  // Teléfono del cliente eligiendo la hora
  const pantalla = (w) => {
    let t = texto(30, 100, 'Elige la hora', { size: 30, weight: 700 })
    t += texto(30, 134, 'Paso 4 de 4', { size: 19, fill: C.stone })
    const bw = (w - 76) / 2
    ;['14:30', '15:30', '16:30', '17:30', '18:00', '18:30'].forEach((h, i) => {
      const bx = 30 + (i % 2) * (bw + 16)
      const by = 170 + Math.floor(i / 2) * 84
      const sel = i === 1
      t += `<rect x="${bx}" y="${by}" width="${bw}" height="64" rx="18" fill="${sel ? C.ink : C.paper2}"/>`
      t += texto(bx + bw / 2, by + 41, h, { size: 22, weight: 600, fill: sel ? C.white : C.ink, anchor: 'middle' })
    })
    t += `<rect x="30" y="440" width="${w - 60}" height="110" rx="20" fill="${C.paper}"/>`
    t += texto(54, 484, 'Limpieza facial', { size: 21, weight: 600 })
    t += texto(54, 518, 'con Valentina, 15:30', { size: 18, fill: C.stone })
    t += `<rect x="30" y="${640}" width="${w - 60}" height="62" rx="31" fill="${C.accent}"/>`
    t += texto(w / 2, 679, 'Confirmar reserva', { size: 21, weight: 600, fill: C.white, anchor: 'middle' })
    return t
  }

  // Correo de confirmación
  const correo = `<g transform="translate(230 770) rotate(-4)">
    ${sombra('<rect width="440" height="150" rx="24" fill="x"/>', 14, 16, 0.2)}
    <rect width="440" height="150" rx="24" fill="${C.white}" stroke="${C.line}" stroke-width="2"/>
    ${check(62, 75, 26, C.accent, C.white)}
    ${texto(110, 66, 'Cita confirmada', { size: 26, weight: 700 })}
    ${texto(110, 102, 'Los detalles llegaron a tu correo', { size: 18, fill: C.stone })}
  </g>`

  return svg(`<rect width="${W}" height="${H}" fill="${C.paper2}"/>${grid(C.ink, 0.06)}
    ${cal}
    ${telefono({ x: 1090, y: 105, w: 400, h: 790, rot: 4, pantalla })}
    ${correo}`)
}

mkdirSync('public/img', { recursive: true })
writeFileSync('public/img/producto-facilcita.svg', facilcita())
writeFileSync('public/img/caso-inventarios.svg', inventarios())
writeFileSync('public/img/caso-terreno.svg', terreno())
writeFileSync('public/img/caso-ecommerce.svg', ecommerce())
writeFileSync('public/img/blog-procesos.svg', portada())
console.log('Ilustraciones generadas en public/img/')
