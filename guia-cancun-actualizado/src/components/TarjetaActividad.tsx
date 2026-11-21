import { CATEGORIA_ICONO, type Actividad } from '../data/actividades'
import { Icono } from './Icono'

interface Props {
  actividad: Actividad
  esFavorito: boolean
  onAlternarFavorito: (id: string) => void
  onAbrir: (id: string) => void
}

export function ImagenActividad({ actividad }: { actividad: Actividad }) {
  if (actividad.imagen) {
    return <img src={actividad.imagen} alt={`Ilustración de ${actividad.titulo}`} loading="lazy" />
  }
  return (
    <div className="image-placeholder" role="img" aria-label={`Ilustración de ${actividad.titulo}`}>
      <Icono nombre={CATEGORIA_ICONO[actividad.categoria]} size={38} />
    </div>
  )
}

export function TarjetaActividad({ actividad, esFavorito, onAlternarFavorito, onAbrir }: Props) {
  return (
    <article className="activity-card" onClick={() => onAbrir(actividad.id)}>
      <div className="activity-image">
        <ImagenActividad actividad={actividad} />
        <span>{actividad.categoria}</span>
        <button
          type="button"
          className={`heart-button${esFavorito ? ' on' : ''}`}
          aria-label={esFavorito ? `Quitar ${actividad.titulo} de favoritos` : `Guardar ${actividad.titulo} en favoritos`}
          aria-pressed={esFavorito}
          onClick={(evento) => {
            evento.stopPropagation()
            onAlternarFavorito(actividad.id)
          }}
        >
          <Icono nombre="corazon" size={15} />
        </button>
      </div>
      <div className="activity-content">
        <h3>{actividad.titulo}</h3>
        <p>{actividad.descripcion}</p>
        <div className="activity-meta">
          <span className="rating"><Icono nombre="estrella" size={14} /> {actividad.calificacion.toFixed(1)}</span>
          <span><Icono nombre="distancia" size={14} /> {actividad.distanciaKm.toLocaleString('es-MX', { maximumFractionDigits: 1 })} km</span>
        </div>
        <div className="activity-footer">
          <strong>{actividad.precioEtiqueta}</strong>
          <button
            type="button"
            onClick={(evento) => {
              evento.stopPropagation()
              onAbrir(actividad.id)
            }}
          >
            Ver detalles
          </button>
        </div>
      </div>
    </article>
  )
}
