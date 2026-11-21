import { useEffect, useMemo, useRef, useState } from 'react'
import { ACTIVIDADES } from './data/actividades'
import { useFavoritos } from './hooks/useFavoritos'
import {
  RANGOS,
  coincideBusqueda,
  formatoMXN,
  planDelDia,
  presupuestoEnMXN,
  type Moneda,
  type RangoId,
} from './lib/filtros'
import { Buscador } from './components/Buscador'
import { DetalleActividad } from './components/DetalleActividad'
import { Icono } from './components/Icono'
import { MapaCancun } from './components/MapaCancun'
import { Presupuesto, type Periodo } from './components/Presupuesto'
import { TarjetaActividad } from './components/TarjetaActividad'
import { CuentaUsuario } from './components/CuentaUsuario'

export default function App() {
  const [textoBusqueda, setTextoBusqueda] = useState('')
  const [consulta, setConsulta] = useState('')
  const [periodo, setPeriodo] = useState<Periodo>('actividad')
  const [monto, setMonto] = useState('')
  const [moneda, setMoneda] = useState<Moneda>('MXN')
  const [rango, setRango] = useState<RangoId | null>(null)
  const [soloFavoritos, setSoloFavoritos] = useState(false)
  const [mostrarResumen, setMostrarResumen] = useState(false)
  const [detalleId, setDetalleId] = useState<string | null>(null)

  const { favoritos, alternar, esFavorito } = useFavoritos()
  const resultadosRef = useRef<HTMLElement>(null)
  const scrollGuardado = useRef(0)

  const presupuestoMXN = presupuestoEnMXN(monto, moneda)

  // Actividades que cumplen búsqueda, rango y favoritos.
  const candidatas = useMemo(() => {
    const regla = RANGOS.find((r) => r.id === rango)
    return ACTIVIDADES.filter(
      (a) =>
        coincideBusqueda(a, consulta) &&
        (!regla || regla.cumple(a.precioMXN)) &&
        (!soloFavoritos || favoritos.includes(a.id)),
    )
  }, [consulta, rango, soloFavoritos, favoritos])

  // "Todo el día": arma el mejor plan dentro del presupuesto. "Por actividad": filtra por precio máximo.
  const plan = useMemo(
    () => (periodo === 'dia' && presupuestoMXN !== null ? planDelDia(candidatas, presupuestoMXN) : null),
    [periodo, presupuestoMXN, candidatas],
  )

  const resultados = useMemo(() => {
    if (plan) return plan.items
    if (presupuestoMXN !== null) return candidatas.filter((a) => a.precioMXN <= presupuestoMXN)
    return candidatas
  }, [plan, presupuestoMXN, candidatas])

  const hayFiltros = consulta.trim() !== '' || rango !== null || presupuestoMXN !== null || soloFavoritos

  const limpiarFiltros = () => {
    setTextoBusqueda('')
    setConsulta('')
    setMonto('')
    setRango(null)
    setSoloFavoritos(false)
    setMostrarResumen(false)
  }

  // Navegación a la pantalla de detalle con historial, para que el botón Atrás del celular funcione.
  const abrirDetalle = (id: string) => {
    scrollGuardado.current = window.scrollY
    window.history.pushState({ detalle: id }, '')
    setDetalleId(id)
    window.scrollTo(0, 0)
  }

  const volver = () => window.history.back()

  useEffect(() => {
    const alRetroceder = (evento: PopStateEvent) => {
      const id = (evento.state as { detalle?: string } | null)?.detalle ?? null
      setDetalleId(id)
      if (id === null) {
        window.requestAnimationFrame(() => window.scrollTo(0, scrollGuardado.current))
      }
    }
    window.addEventListener('popstate', alRetroceder)
    return () => window.removeEventListener('popstate', alRetroceder)
  }, [])

  const verRecomendaciones = () => {
    setMostrarResumen(true)
    resultadosRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const mensaje = (() => {
    if (!mostrarResumen) return ''
    if (resultados.length === 0) return 'No hay actividades con esos filtros. Prueba con otro monto o rango.'
    if (plan) return `Plan de ${plan.items.length} ${plan.items.length === 1 ? 'actividad' : 'actividades'} por ${formatoMXN(plan.total)}`
    return `${resultados.length} ${resultados.length === 1 ? 'opción lista' : 'opciones listas'} para ti`
  })()

  const actividadAbierta = ACTIVIDADES.find((a) => a.id === detalleId)

  if (actividadAbierta) {
    return (
      <main className="app-shell">
        <div className="paper-noise" />
        <DetalleActividad
          actividad={actividadAbierta}
          esFavorito={esFavorito(actividadAbierta.id)}
          onAlternarFavorito={alternar}
          onVolver={volver}
        />
      </main>
    )
  }

  return (
    <main className="app-shell">
      <div className="paper-noise" />
      <header className="top-header">
        <div className="wood-sign">
          <span className="sign-leaf">◆</span>
          <span>Guía Cancún</span>
        </div>
        <div className="location-pill">
          <Icono nombre="ubicacion" size={14} />
          <span><strong>Cancún, Q.R.</strong><small>Distancias desde el centro</small></span>
        </div>
      </header>

      <CuentaUsuario
        periodo={periodo}
        onPeriodo={setPeriodo}
        monto={monto}
        onMonto={setMonto}
        moneda={moneda}
        onMoneda={setMoneda}
        favoritos={favoritos}
        onAlternarFavorito={alternar}
      />

      <Buscador
        texto={textoBusqueda}
        onEscribir={(texto) => {
          setTextoBusqueda(texto)
          setConsulta(texto)
        }}
        onElegir={(nombre, consultaElegida) => {
          setTextoBusqueda(nombre)
          setConsulta(consultaElegida)
        }}
        onLimpiar={() => {
          setTextoBusqueda('')
          setConsulta('')
        }}
      />

      <Presupuesto
        periodo={periodo}
        onPeriodo={setPeriodo}
        monto={monto}
        onMonto={setMonto}
        moneda={moneda}
        onMoneda={setMoneda}
        rango={rango}
        onRango={setRango}
        presupuestoMXN={presupuestoMXN}
        mensaje={mensaje}
        onVerRecomendaciones={verRecomendaciones}
      />

      <section className="discovery" aria-labelledby="titulo-descubrir" ref={resultadosRef}>
        <div className="section-heading">
          <div>
            <span className="eyebrow">RINCONES PARA DISFRUTAR</span>
            <h2 id="titulo-descubrir">{hayFiltros ? 'Opciones para ti' : '¿Sin plan? Opciones para ti'}</h2>
          </div>
          <span className="botanical" aria-hidden="true">✦</span>
        </div>

        <div className="results-bar">
          <span aria-live="polite">
            {resultados.length} {resultados.length === 1 ? 'resultado' : 'resultados'}
          </span>
          <div>
            <button
              type="button"
              className={`fav-filter${soloFavoritos ? ' on' : ''}`}
              aria-pressed={soloFavoritos}
              onClick={() => setSoloFavoritos((valor) => !valor)}
            >
              <Icono nombre="corazon" size={13} /> Favoritos ({favoritos.length})
            </button>
            {hayFiltros && (
              <button type="button" className="text-button" onClick={limpiarFiltros}>
                Limpiar filtros
              </button>
            )}
          </div>
        </div>

        {plan && plan.items.length > 0 && presupuestoMXN !== null && (
          <div className="plan-card" role="status">
            <strong>Tu día por {formatoMXN(presupuestoMXN)}</strong>
            <span>
              {plan.items.length} {plan.items.length === 1 ? 'actividad' : 'actividades'} · total {formatoMXN(plan.total)} · te sobran {formatoMXN(presupuestoMXN - plan.total)}
            </span>
          </div>
        )}

        {resultados.length > 0 ? (
          <div className="activity-list">
            {resultados.map((actividad) => (
              <TarjetaActividad
                key={actividad.id}
                actividad={actividad}
                esFavorito={esFavorito(actividad.id)}
                onAlternarFavorito={alternar}
                onAbrir={abrirDetalle}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>
              {soloFavoritos && favoritos.length === 0
                ? 'Aún no tienes favoritos. Toca el corazón de una actividad para guardarla.'
                : 'No encontramos actividades con esos filtros.'}
            </p>
            <button type="button" className="primary-button" onClick={limpiarFiltros}>
              Ver todas las actividades
            </button>
          </div>
        )}
      </section>

      <MapaCancun actividades={resultados} onAbrir={abrirDetalle} />

      <footer>
        <span>✦</span>
        <p>Hecho para descubrir Cancún con calma</p>
        <span>✦</span>
      </footer>
      <p className="footer-note">Precios, horarios y distancias son aproximados.</p>
    </main>
  )
}
