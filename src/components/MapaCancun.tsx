import { useState } from 'react'
import type { Actividad } from '../data/actividades'
import { Icono } from './Icono'

interface Props {
  actividades: Actividad[]
  onAbrir: (id: string) => void
}

const PIN = 'M10 -19c0 9-10 19-10 19s-10-10-10-19a10 10 0 1 1 20 0Z'

export function MapaCancun({ actividades, onAbrir }: Props) {
  const [seleccionId, setSeleccionId] = useState<string | null>(null)
  const seleccionada = actividades.find((a) => a.id === seleccionId) ?? null

  return (
    <section className="map-card" aria-labelledby="titulo-mapa">
      <div className="section-heading map-heading">
        <div>
          <span className="eyebrow">UBÍCATE A TU RITMO</span>
          <h2 id="titulo-mapa">Mapa de Cancún</h2>
        </div>
        <span className="map-icon"><Icono nombre="mapa" size={20} /></span>
      </div>

      <div className="map-frame">
        <svg viewBox="0 0 330 300" role="group" aria-label="Mapa ilustrado de Cancún. Cada pin es una actividad.">
          <defs>
            <filter id="sombra" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#37442e" floodOpacity=".22" />
            </filter>
          </defs>
          <rect width="330" height="300" rx="17" fill="#9dbdb1" />
          <path d="M0 0h189c-14 22-19 45-10 67 9 24 11 46-1 71-17 35-48 31-57 66-8 30 11 61 3 96H0Z" fill="#ced4bd" />
          <path d="M174 0h36c-15 28-14 51-4 75 13 31 4 58-17 87-20 28-20 49-5 70 18 27 24 44 25 68h-39c6-30-4-50-17-68-19-28-15-55 9-85 18-23 24-46 12-72-12-27-13-50 0-75Z" fill="#ebe7d5" />
          <path d="M222 3c28 35 34 75 24 119-8 37-30 67-30 105 0 28 10 53 22 73h42c-20-34-24-62-17-87 9-33 31-59 36-95 6-43-5-82-32-118Z" fill="#f6f4ea" stroke="#dfb858" strokeWidth="3" />
          <path d="M0 55c41-9 91-5 136 11M10 155c33-18 65-22 109-13M25 244c32-17 69-22 101-12" stroke="#a4ad8b" strokeWidth="4" strokeLinecap="round" opacity=".7" fill="none" />
          <path d="M190 17c19 33 24 63 17 96-7 34-28 65-27 94 0 27 14 52 20 80" stroke="#9d784b" strokeWidth="3" strokeDasharray="3 5" fill="none" />
          <path d="M247 17c20 33 21 70 12 102-10 37-31 69-26 107 3 22 12 40 21 57" stroke="#d2b067" strokeWidth="2.5" strokeDasharray="2 5" fill="none" />

          <g className="map-label">
            <rect x="30" y="68" width="100" height="32" rx="9" />
            <text x="80" y="82">Centro</text><text x="80" y="93">Benito Juárez</text>
          </g>
          <g className="map-label small">
            <rect x="21" y="222" width="98" height="25" rx="8" />
            <text x="70" y="238">Alfredo V. Bonfil</text>
          </g>
          <g className="map-label small">
            <rect x="203" y="51" width="99" height="25" rx="8" />
            <text x="252" y="67">Zona Hotelera</text>
          </g>
          <g className="map-label small">
            <rect x="214" y="239" width="91" height="25" rx="8" />
            <text x="259" y="255">Playa Delfines</text>
          </g>
          <g className="map-label small">
            <rect x="220" y="12" width="96" height="25" rx="8" />
            <text x="268" y="28">Costa Mujeres</text>
          </g>

          <text x="164" y="144" transform="rotate(-77 164 144)" className="water-label">Laguna Nichupté</text>
          <text x="293" y="176" transform="rotate(84 293 176)" className="sea-label">Mar Caribe</text>

          <g fill="#5b6b47" opacity=".9">
            <path d="M54 33c8-13 16-8 11 5 12-7 17 3 5 10-8 4-18-2-16-15Z" />
            <path d="M80 184c7-13 15-8 11 4 11-7 16 3 4 10-8 4-17-2-15-14Z" />
            <path d="M137 258c7-13 15-8 11 4 11-7 16 3 4 10-8 4-17-2-15-14Z" />
          </g>

          <g filter="url(#sombra)">
            <circle cx="130" cy="77" r="10" fill="#f6f4ea" />
            <circle cx="130" cy="77" r="6" fill="#37442e" />
            <circle cx="130" cy="77" r="2" fill="#f6f4ea" />
          </g>

          {actividades.map((actividad) => {
            const activo = actividad.id === seleccionId
            const abrir = () => setSeleccionId(actividad.id)
            return (
              <g
                key={actividad.id}
                className={`map-pin${activo ? ' active' : ''}`}
                transform={`translate(${actividad.pin.x} ${actividad.pin.y})${activo ? ' scale(1.25)' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={`${actividad.titulo}. Toca para ver un resumen`}
                aria-pressed={activo}
                onClick={abrir}
                onKeyDown={(evento) => {
                  if (evento.key === 'Enter' || evento.key === ' ') {
                    evento.preventDefault()
                    abrir()
                  }
                }}
              >
                <path d={PIN} filter="url(#sombra)" />
                <circle cx="0" cy="-19" r="3.5" />
              </g>
            )
          })}
        </svg>
      </div>

      {seleccionada ? (
        <div className="map-info" role="status">
          <div>
            <strong>{seleccionada.titulo}</strong>
            <small>{seleccionada.precioEtiqueta} · {seleccionada.distanciaKm.toLocaleString('es-MX', { maximumFractionDigits: 1 })} km</small>
          </div>
          <button type="button" onClick={() => onAbrir(seleccionada.id)}>Ver detalles</button>
        </div>
      ) : (
        <p className="map-hint">
          {actividades.length > 0 ? 'Toca un pin para ver la actividad.' : 'No hay pines con los filtros actuales.'}
        </p>
      )}

      <a
        className="secondary-button"
        href="https://www.google.com/maps/search/?api=1&query=Canc%C3%BAn%2C%20Quintana%20Roo"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icono nombre="mapa" size={18} />
        Explorar mapa
      </a>
    </section>
  )
}
