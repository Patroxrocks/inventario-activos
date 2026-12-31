import { useState } from 'react'
import { ACTIVO_VACIO } from '../utils/activos'

const STORAGE_KEY = 'listado'

function leerActivos() {
  try {
    const datos = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(datos)) return []
    // Los registros guardados por versiones anteriores no tenían id.
    return datos
      .filter((activo) => activo && typeof activo === 'object')
      .map((activo, i) => ({ id: `previo-${i}`, ...ACTIVO_VACIO, ...activo }))
  } catch {
    return []
  }
}

function nuevoId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

// Cada operación devuelve false si el navegador no permitió guardar.
export function useActivos() {
  const [activos, setActivos] = useState(leerActivos)

  function guardar(nuevos) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nuevos))
    } catch {
      return false
    }
    setActivos(nuevos)
    return true
  }

  return {
    activos,
    agregar: (activo) => guardar([...activos, { ...activo, id: nuevoId() }]),
    actualizar: (id, cambios) =>
      guardar(activos.map((activo) => (activo.id === id ? { ...cambios, id } : activo))),
    eliminar: (id) => guardar(activos.filter((activo) => activo.id !== id)),
  }
}
