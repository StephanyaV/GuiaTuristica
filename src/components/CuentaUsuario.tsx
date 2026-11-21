import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ACTIVIDADES } from '../data/actividades'
import type { Moneda } from '../lib/filtros'
import type { Periodo } from './Presupuesto'

interface Usuario {
  id: number
  name: string
  email: string
  preferred_currency: string
  default_budget: number | string
  budget_mode: string
}

interface ActividadGuardada {
  activity_slug: string
  activity_title: string
  category: string
  estimated_cost_mxn: number | string
}

interface Props {
  periodo: Periodo
  onPeriodo: (periodo: Periodo) => void
  monto: string
  onMonto: (monto: string) => void
  moneda: Moneda
  onMoneda: (moneda: Moneda) => void
  favoritos: string[]
  onAlternarFavorito: (id: string) => void
}

export function CuentaUsuario({
  periodo,
  onPeriodo,
  monto,
  onMonto,
  moneda,
  onMoneda,
  favoritos,
  onAlternarFavorito,
}: Props) {
  const [usuario, setUsuario] = useState<Usuario | null>(null)
  const [cargando, setCargando] = useState(true)
  const [abierto, setAbierto] = useState(false)
  const [modoRegistro, setModoRegistro] = useState(false)
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  const hidratandoRef = useRef(false)
  const listoPreferenciasRef = useRef(false)
  const listoFavoritosRef = useRef(false)
  const favoritosServidorRef = useRef<Set<string>>(new Set())

  const aplicarUsuario = async (u: Usuario) => {
    hidratandoRef.current = true
    setUsuario(u)
    const monedaUsuario: Moneda = u.preferred_currency === 'USD' ? 'USD' : 'MXN'
    onMoneda(monedaUsuario)
    if (u.default_budget !== null && u.default_budget !== undefined) {
      const numero = Number(u.default_budget)
      if (Number.isFinite(numero) && numero > 0) {
        onMonto(String(numero))
      }
    }
    const periodoUsuario: Periodo =
      u.budget_mode === 'full_day' || u.budget_mode === 'dia' ? 'dia' : 'actividad'
    onPeriodo(periodoUsuario)

    try {
      const resp = await fetch('/api/activities/saved', { credentials: 'include' })
      if (resp.ok) {
        const datos = (await resp.json()) as { activities?: ActividadGuardada[] }
        const lista = datos.activities ?? []
        const slugsRemotos = new Set(lista.map((a) => a.activity_slug))
        favoritosServidorRef.current = new Set(slugsRemotos)

        slugsRemotos.forEach((slug) => {
          if (!favoritos.includes(slug)) {
            onAlternarFavorito(slug)
          }
        })

        for (const slugLocal of favoritos) {
          if (!slugsRemotos.has(slugLocal)) {
            const act = ACTIVIDADES.find((a) => a.id === slugLocal)
            if (act) {
              await fetch('/api/activities/saved', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                  activity_slug: act.id,
                  activity_title: act.titulo,
                  category: act.categoria,
                  estimated_cost_mxn: act.precioMXN,
                }),
              })
              favoritosServidorRef.current.add(slugLocal)
            }
          }
        }
      }
    } catch {
      listoFavoritosRef.current = true
    }

    window.setTimeout(() => {
      hidratandoRef.current = false
      listoPreferenciasRef.current = true
      listoFavoritosRef.current = true
    }, 100)
  }

  useEffect(() => {
    let activo = true
    fetch('/api/auth/me', { credentials: 'include' })
      .then(async (resp) => {
        if (!resp.ok) return null
        const datos = (await resp.json()) as { user?: Usuario | null }
        return datos.user ?? null
      })
      .then((u) => {
        if (activo && u) {
          void aplicarUsuario(u)
        }
      })
      .catch(() => null)
      .finally(() => {
        if (activo) setCargando(false)
      })
    return () => {
      activo = false
    }
  }, [])

  useEffect(() => {
    if (!usuario || hidratandoRef.current || !listoPreferenciasRef.current) return
    const temporizador = window.setTimeout(() => {
      const presupuestoNumero = monto.trim() === '' ? null : Number(monto)
      void fetch('/api/user/preferences', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          preferred_currency: moneda,
          default_budget:
            presupuestoNumero !== null && Number.isFinite(presupuestoNumero)
              ? presupuestoNumero
              : undefined,
          budget_mode: periodo === 'dia' ? 'full_day' : 'per_activity',
        }),
      }).catch(() => null)
    }, 400)
    return () => window.clearTimeout(temporizador)
  }, [usuario, moneda, monto, periodo])

  useEffect(() => {
    if (!usuario || hidratandoRef.current || !listoFavoritosRef.current) return
    const actuales = new Set(favoritos)
    const previos = favoritosServidorRef.current

    actuales.forEach((slug) => {
      if (!previos.has(slug)) {
        const act = ACTIVIDADES.find((a) => a.id === slug)
        if (act) {
          previos.add(slug)
          void fetch('/api/activities/saved', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
              activity_slug: act.id,
              activity_title: act.titulo,
              category: act.categoria,
              estimated_cost_mxn: act.precioMXN,
            }),
          }).catch(() => null)
        }
      }
    })

    Array.from(previos).forEach((slug) => {
      if (!actuales.has(slug)) {
        previos.delete(slug)
        void fetch(`/api/activities/saved/${encodeURIComponent(slug)}`, {
          method: 'DELETE',
          credentials: 'include',
        }).catch(() => null)
      }
    })
  }, [favoritos, usuario])

  const enviarFormulario = async (evento: FormEvent) => {
    evento.preventDefault()
    setError('')
    setEnviando(true)
    const ruta = modoRegistro ? '/api/auth/register' : '/api/auth/login'
    const cuerpo = modoRegistro
      ? {
          name: nombre,
          email: correo,
          password: contrasena,
          preferred_currency: moneda,
        }
      : {
          email: correo,
          password: contrasena,
        }

    try {
      const resp = await fetch(ruta, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(cuerpo),
      })
      const datos = (await resp.json()) as { user?: Usuario; error?: string }
      if (!resp.ok || !datos.user) {
        setError(datos.error ?? 'No se pudo iniciar sesión')
      } else {
        setAbierto(false)
        setNombre('')
        setCorreo('')
        setContrasena('')
        await aplicarUsuario(datos.user)
      }
    } catch {
      setError('No se pudo conectar con el servidor')
    } finally {
      setEnviando(false)
    }
  }

  const cerrarSesion = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      })
    } finally {
      setUsuario(null)
      listoPreferenciasRef.current = false
      listoFavoritosRef.current = false
      favoritosServidorRef.current.clear()
    }
  }

  if (cargando) return null

  return (
    <section className="auth-card" aria-label="Cuenta de usuario">
      {usuario ? (
        <div className="auth-bar">
          <div className="auth-user">
            <strong>Hola, {usuario.name}</strong>
            <small>{usuario.email} · Sincronizado</small>
          </div>
          <button type="button" className="auth-btn-secondary" onClick={cerrarSesion}>
            Salir
          </button>
        </div>
      ) : (
        <>
          <div className="auth-bar">
            <div className="auth-user">
              <strong>Tu cuenta</strong>
              <small>Guarda tu presupuesto y favoritos</small>
            </div>
            <button
              type="button"
              className="auth-btn-primary"
              onClick={() => {
                setAbierto((v) => !v)
                setError('')
              }}
            >
              {abierto ? 'Cerrar' : 'Entrar'}
            </button>
          </div>

          {abierto && (
            <form className="auth-form" onSubmit={enviarFormulario}>
              <div className="segment-control">
                <button
                  type="button"
                  className={!modoRegistro ? 'active' : ''}
                  onClick={() => {
                    setModoRegistro(false)
                    setError('')
                  }}
                >
                  Iniciar sesión
                </button>
                <button
                  type="button"
                  className={modoRegistro ? 'active' : ''}
                  onClick={() => {
                    setModoRegistro(true)
                    setError('')
                  }}
                >
                  Crear cuenta
                </button>
              </div>

              {modoRegistro && (
                <input
                  type="text"
                  placeholder="Tu nombre"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  required
                />
              )}
              <input
                type="email"
                placeholder="Correo electrónico"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Contraseña"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                required
              />

              {error && <p className="auth-error">{error}</p>}

              <button type="submit" className="primary-button" disabled={enviando}>
                {enviando ? 'Conectando...' : modoRegistro ? 'Registrarme' : 'Entrar'}
              </button>
            </form>
          )}
        </>
      )}
    </section>
  )
}
