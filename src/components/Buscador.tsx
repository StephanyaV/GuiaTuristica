import { useState } from 'react'
import { SUGERENCIAS } from '../data/actividades'
import { normalizar } from '../lib/filtros'
import { Icono } from './Icono'

interface Props {
  texto: string
  onEscribir: (texto: string) => void
  onElegir: (nombre: string, consulta: string) => void
  onLimpiar: () => void
}

export function Buscador({ texto, onEscribir, onElegir, onLimpiar }: Props) {
  const [abierto, setAbierto] = useState(false)

  const sugerencias = SUGERENCIAS.filter((s) => normalizar(s.nombre).includes(normalizar(texto)))

  return (
    <section className="search-area" aria-label="Búsqueda de actividades">
      <div className="search-box">
        <Icono nombre="buscar" size={20} />
        <input
          value={texto}
          onChange={(evento) => {
            onEscribir(evento.target.value)
            setAbierto(true)
          }}
          onFocus={() => setAbierto(true)}
          onBlur={() => window.setTimeout(() => setAbierto(false), 150)}
          placeholder="¿Qué actividad quieres hacer hoy?"
          aria-label="Buscar una actividad"
          enterKeyHint="search"
          autoComplete="off"
        />
        {texto && (
          <button type="button" className="clear-button" onClick={onLimpiar} aria-label="Borrar búsqueda">
            <Icono nombre="cerrar" size={16} />
          </button>
        )}
      </div>

      {abierto && sugerencias.length > 0 && (
        <div className="autocomplete">
          <p>Sugerencias para descubrir</p>
          {sugerencias.map((opcion) => (
            <button
              key={opcion.nombre}
              type="button"
              onMouseDown={(evento) => evento.preventDefault()}
              onClick={() => {
                onElegir(opcion.nombre, opcion.consulta)
                setAbierto(false)
              }}
            >
              <span><Icono nombre={opcion.icono} size={17} /></span>
              {opcion.nombre}
              <Icono nombre="flecha" size={15} />
            </button>
          ))}
        </div>
      )}
    </section>
  )
}
