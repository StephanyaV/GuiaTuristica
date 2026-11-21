import type { Actividad } from '../data/actividades'

/** Tipo de cambio aproximado para convertir USD a MXN. Actualízalo cuando lo necesites. */
export const TASA_USD_MXN = 18

export type Moneda = 'MXN' | 'USD'
export type RangoId = 'gratis' | 'menos500' | 'medio' | 'mas1500'

export interface Rango {
  id: RangoId
  etiqueta: string
  cumple: (precio: number) => boolean
}

export const RANGOS: Rango[] = [
  { id: 'gratis', etiqueta: 'Gratis', cumple: (p) => p === 0 },
  { id: 'menos500', etiqueta: '< $500', cumple: (p) => p < 500 },
  { id: 'medio', etiqueta: '$500 - $1,500', cumple: (p) => p >= 500 && p <= 1500 },
  { id: 'mas1500', etiqueta: '+$1,500', cumple: (p) => p > 1500 },
]

export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

export function coincideBusqueda(actividad: Actividad, consulta: string): boolean {
  const palabras = normalizar(consulta).split(/\s+/).filter(Boolean)
  if (palabras.length === 0) return true
  const texto = normalizar(
    [actividad.titulo, actividad.descripcion, actividad.categoria, ...actividad.etiquetas].join(' '),
  )
  return palabras.every((palabra) => texto.includes(palabra))
}

/** Convierte lo que escribió la persona a pesos. Devuelve null si está vacío o no es válido. */
export function presupuestoEnMXN(texto: string, moneda: Moneda): number | null {
  if (texto.trim() === '') return null
  const numero = Number(texto)
  if (!Number.isFinite(numero) || numero < 0) return null
  return moneda === 'USD' ? numero * TASA_USD_MXN : numero
}

export function formatoMXN(valor: number): string {
  return `$${Math.round(valor).toLocaleString('es-MX')} MXN`
}

export interface PlanDelDia {
  items: Actividad[]
  total: number
}

/**
 * Arma el mejor plan para un día: la combinación (máx. 4 actividades) con mayor
 * calificación total que no pase del presupuesto. Se ordena de la más cerca a la más lejos.
 */
export function planDelDia(candidatas: Actividad[], presupuesto: number, maximo = 4): PlanDelDia {
  const lista = candidatas.slice(0, 14)
  let mejor: PlanDelDia = { items: [], total: 0 }
  let mejorValor = 0

  for (let mascara = 1; mascara < 1 << lista.length; mascara++) {
    const elegidas = lista.filter((_, i) => mascara & (1 << i))
    if (elegidas.length > maximo) continue
    const total = elegidas.reduce((suma, a) => suma + a.precioMXN, 0)
    if (total > presupuesto) continue
    const valor = elegidas.reduce((suma, a) => suma + a.calificacion, 0)
    if (valor > mejorValor || (valor === mejorValor && total < mejor.total)) {
      mejor = { items: elegidas, total }
      mejorValor = valor
    }
  }

  mejor.items = [...mejor.items].sort((a, b) => a.distanciaKm - b.distanciaKm)
  return mejor
}
