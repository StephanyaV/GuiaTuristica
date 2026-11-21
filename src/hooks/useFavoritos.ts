import { useCallback, useEffect, useState } from 'react'

const CLAVE = 'guia-cancun-favoritos'

function leer(): string[] {
  try {
    const crudo = window.localStorage.getItem(CLAVE)
    const datos: unknown = crudo ? JSON.parse(crudo) : []
    return Array.isArray(datos) ? datos.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

/** Favoritos guardados en el dispositivo. Si el almacenamiento falla, funciona solo en memoria. */
export function useFavoritos() {
  const [favoritos, setFavoritos] = useState<string[]>(leer)

  useEffect(() => {
    try {
      window.localStorage.setItem(CLAVE, JSON.stringify(favoritos))
    } catch {
      /* sin almacenamiento: se queda en memoria */
    }
  }, [favoritos])

  const alternar = useCallback((id: string) => {
    setFavoritos((actuales) => (actuales.includes(id) ? actuales.filter((x) => x !== id) : [...actuales, id]))
  }, [])

  return { favoritos, alternar, esFavorito: (id: string) => favoritos.includes(id) }
}
