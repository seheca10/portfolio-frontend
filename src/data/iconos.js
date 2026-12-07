// Herramienta (nombre en Sanity) -> icono de simple-icons
import * as si from 'simple-icons'

const MAPA = [
  ['javascript', 'siJavascript'],
  ['next', 'siNextdotjs'],
  ['react', 'siReact'],
  ['laravel', 'siLaravel'],
  ['livewire', 'siLivewire'],
  ['php', 'siPhp'],
  ['sanity', 'siSanity'],
  ['astro', 'siAstro'],
  ['tailwind', 'siTailwindcss'],
  ['github', 'siGithub'],
  ['git', 'siGit'],
  ['prestashop', 'siPrestashop'],
  ['wordpress', 'siWordpress'],
  ['joomla', 'siJoomla'],
  ['moodle', 'siMoodle'],
  ['mysql', 'siMysql'],
  ['postgres', 'siPostgresql'],
  ['whatsapp', 'siWhatsapp'],
  ['odoo', 'siOdoo'],
]

export function iconoDe(nombre = '') {
  const k = nombre.toLowerCase()
  const hit = MAPA.find(([m]) => k.includes(m))
  return hit ? si[hit[1]] ?? null : null
}

export function colorDe(nombre = '') {
  if (nombre.toLowerCase().includes('aws')) return '#FF9900'
  const i = iconoDe(nombre)
  return i ? `#${i.hex}` : '#121110'
}

// Texto claro u oscuro según el color de fondo
export function tintaSobre(hex) {
  const n = parseInt(hex.slice(1), 16)
  const l = (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return l > 0.62 ? '#121110' : '#ffffff'
}
