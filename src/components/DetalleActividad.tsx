import type { Actividad } from '../data/actividades'
import { Icono } from './Icono'
import { ImagenActividad } from './TarjetaActividad'

interface Props {
  actividad: Actividad
  esFavorito: boolean
  onAlternarFavorito: (id: string) => void
  onVolver: () => void
}

export function DetalleActividad({ actividad, esFavorito, onAlternarFavorito, onVolver }: Props) {
  const enlaceMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(actividad.busquedaMapa)}`

  return (
    <section className="detail" aria-labelledby="titulo-detalle">
      <div className="detail-bar">
        <button type="button" className="round-button" onClick={onVolver} aria-label="Volver a la lista">
          <Icono nombre="volver" size={18} />
        </button>
        <button
          type="button"
          className={`round-button${esFavorito ? ' on' : ''}`}
          onClick={() => onAlternarFavorito(actividad.id)}
          aria-pressed={esFavorito}
          aria-label={esFavorito ? 'Quitar de favoritos' : 'Guardar en favoritos'}
        >
          <Icono nombre="corazon" size={18} />
        </button>
      </div>

      <div className="detail-hero">
        <ImagenActividad actividad={actividad} />
        <span>{actividad.categoria}</span>
      </div>

      <div className="detail-body">
        <h1 id="titulo-detalle">{actividad.titulo}</h1>

        <div className="detail-chips">
          <span className="rating"><Icono nombre="estrella" size={14} /> {actividad.calificacion.toFixed(1)}</span>
          <span><Icono nombre="distancia" size={14} /> {actividad.distanciaKm.toLocaleString('es-MX', { maximumFractionDigits: 1 })} km del centro</span>
          <span><Icono nombre="reloj" size={14} /> {actividad.duracion}</span>
        </div>

        <p className="detail-text">{actividad.detalle}</p>

        <dl className="detail-facts">
          <div>
            <dt>Precio</dt>
            <dd>{actividad.precioEtiqueta}</dd>
          </div>
          <div>
            <dt>Horario</dt>
            <dd>{actividad.horario}</dd>
          </div>
        </dl>

        <h2 className="detail-subtitle">Consejos</h2>
        <ul className="detail-tips">
          {actividad.consejos.map((consejo) => (
            <li key={consejo}>{consejo}</li>
          ))}
        </ul>

        <a className="primary-button" href={enlaceMapa} target="_blank" rel="noopener noreferrer">
          <Icono nombre="navegar" size={18} />
          Cómo llegar
        </a>
        <p className="detail-note">Precios y horarios aproximados. Confírmalos antes de ir.</p>
      </div>
    </section>
  )
}
