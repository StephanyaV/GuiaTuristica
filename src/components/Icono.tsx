import type { ReactNode } from 'react'

export type IconName =
  | 'buscar'
  | 'ubicacion'
  | 'aleta'
  | 'cenote'
  | 'playa'
  | 'estrella'
  | 'distancia'
  | 'flecha'
  | 'mapa'
  | 'corazon'
  | 'volver'
  | 'reloj'
  | 'cerrar'
  | 'navegar'

const PATHS: Record<IconName, ReactNode> = {
  buscar: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  ubicacion: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  aleta: <><path d="M4 15c5-1 9-5 12-10 2 5 2 10-1 14-4 1-8 0-11-4Z" /><path d="m12 11 7 3" /></>,
  cenote: <><path d="M3 16c2-4 4-6 9-6s7 2 9 6" /><path d="M5 16c2 3 12 3 14 0" /><path d="M8 7h8M10 4h4" /></>,
  playa: <><path d="M3 18c4-3 7 3 11 0s5-1 7 0" /><path d="M12 15V5m0 0c-3 0-5 2-5 4 2-1 3-1 5 0m0-4c3 0 5 2 5 4-2-1-3-1-5 0" /></>,
  estrella: <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />,
  distancia: <><circle cx="7" cy="17" r="2" /><circle cx="17" cy="7" r="2" /><path d="M8.5 15.5 15.5 8.5" /></>,
  flecha: <><path d="M5 12h14" /><path d="m14 7 5 5-5 5" /></>,
  mapa: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z" /><path d="M9 3v15m6-12v15" /></>,
  corazon: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z" />,
  volver: <><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></>,
  reloj: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  cerrar: <path d="M18 6 6 18M6 6l12 12" />,
  navegar: <path d="m3 11 18-8-8 18-2-8-8-2Z" />,
}

export function Icono({ nombre, size = 18 }: { nombre: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[nombre]}
    </svg>
  )
}
