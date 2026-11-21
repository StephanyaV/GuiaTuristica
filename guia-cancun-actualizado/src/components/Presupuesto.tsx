import { RANGOS, TASA_USD_MXN, formatoMXN, type Moneda, type RangoId } from '../lib/filtros'
import { Icono } from './Icono'

export type Periodo = 'actividad' | 'dia'

interface Props {
  periodo: Periodo
  onPeriodo: (periodo: Periodo) => void
  monto: string
  onMonto: (monto: string) => void
  moneda: Moneda
  onMoneda: (moneda: Moneda) => void
  rango: RangoId | null
  onRango: (rango: RangoId | null) => void
  presupuestoMXN: number | null
  mensaje: string
  onVerRecomendaciones: () => void
}

export function Presupuesto({
  periodo,
  onPeriodo,
  monto,
  onMonto,
  moneda,
  onMoneda,
  rango,
  onRango,
  presupuestoMXN,
  mensaje,
  onVerRecomendaciones,
}: Props) {
  return (
    <section className="budget-card" aria-labelledby="titulo-presupuesto">
      <div className="budget-title">
        <div>
          <span className="eyebrow">ELIGE SIN PREOCUPARTE</span>
          <h2 id="titulo-presupuesto">Tu presupuesto</h2>
        </div>
        <span className="coin" aria-hidden="true">$</span>
      </div>

      <div className="segment-control" role="group" aria-label="Tipo de presupuesto">
        <button className={periodo === 'actividad' ? 'active' : ''} onClick={() => onPeriodo('actividad')} type="button" aria-pressed={periodo === 'actividad'}>
          Por actividad
        </button>
        <button className={periodo === 'dia' ? 'active' : ''} onClick={() => onPeriodo('dia')} type="button" aria-pressed={periodo === 'dia'}>
          Todo el día
        </button>
      </div>

      <label className="budget-input">
        <span aria-hidden="true">$</span>
        <input
          type="number"
          inputMode="decimal"
          min="0"
          value={monto}
          onChange={(evento) => onMonto(evento.target.value)}
          placeholder={periodo === 'dia' ? 'Presupuesto para todo el día' : 'Máximo por actividad'}
          aria-label="Monto de tu presupuesto"
        />
        <select value={moneda} onChange={(evento) => onMoneda(evento.target.value as Moneda)} aria-label="Moneda">
          <option value="MXN">MXN</option>
          <option value="USD">USD</option>
        </select>
      </label>
      {moneda === 'USD' && presupuestoMXN !== null && (
        <p className="budget-hint">≈ {formatoMXN(presupuestoMXN)} (1 USD ≈ ${TASA_USD_MXN} MXN, aproximado)</p>
      )}

      <div className="quick-pills" role="group" aria-label="Presupuestos rápidos">
        {RANGOS.map((opcion) => (
          <button
            key={opcion.id}
            type="button"
            className={rango === opcion.id ? 'selected' : ''}
            aria-pressed={rango === opcion.id}
            onClick={() => onRango(rango === opcion.id ? null : opcion.id)}
          >
            {opcion.etiqueta}
          </button>
        ))}
      </div>

      <button className="primary-button" type="button" onClick={onVerRecomendaciones}>
        Ver recomendaciones
        <Icono nombre="flecha" size={18} />
      </button>
      {mensaje && <p className="filter-message" role="status">{mensaje}</p>}
    </section>
  )
}
