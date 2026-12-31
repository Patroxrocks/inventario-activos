import { useRef, useState } from 'react'
import Campo from './Campo'
import TablaActivos from './TablaActivos'
import { useActivos } from '../hooks/useActivos'
import {
  ACTIVO_VACIO,
  CAMPOS,
  filtrarActivos,
  recortarActivo,
  validarActivo,
} from '../utils/activos'

const ERROR_AL_GUARDAR = {
  tipo: 'error',
  texto: 'El navegador no permitió guardar los cambios. Revisa el espacio o los permisos del sitio.',
}

function Formulario() {
  const { activos, agregar, actualizar, eliminar } = useActivos()
  const [datos, setDatos] = useState(ACTIVO_VACIO)
  const [errores, setErrores] = useState({})
  const [idEditado, setIdEditado] = useState(null)
  const [mensaje, setMensaje] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const formulario = useRef(null)

  const visibles = filtrarActivos(activos, busqueda)

  function cambiarCampo(nombre, valor) {
    setDatos({ ...datos, [nombre]: valor })
    setErrores({ ...errores, [nombre]: undefined })
  }

  function limpiar() {
    setDatos(ACTIVO_VACIO)
    setErrores({})
    setIdEditado(null)
  }

  function enviar(e) {
    e.preventDefault()
    const activo = recortarActivo(datos)
    const nuevosErrores = validarActivo(activo, activos, idEditado)
    setErrores(nuevosErrores)

    const conError = CAMPOS.filter(({ nombre }) => nuevosErrores[nombre])
    if (conError.length > 0) {
      const lista = conError.map(({ etiqueta }) => etiqueta).join(', ')
      setMensaje({ tipo: 'error', texto: `No se pudo guardar. Revisa: ${lista}.` })
      formulario.current.elements[conError[0].nombre].focus()
      return
    }

    const guardado = idEditado ? actualizar(idEditado, activo) : agregar(activo)
    if (!guardado) {
      setMensaje(ERROR_AL_GUARDAR)
      return
    }
    setMensaje({
      tipo: 'exito',
      texto: `Activo "${activo.nombre}" (código ${activo.codigo}) ${idEditado ? 'actualizado' : 'agregado'}.`,
    })
    limpiar()
  }

  function editar(activo) {
    setDatos(activo)
    setErrores({})
    setIdEditado(activo.id)
    setMensaje(null)
    formulario.current.scrollIntoView({ block: 'start' })
    formulario.current.elements.codigo.focus({ preventScroll: true })
  }

  function cancelar() {
    limpiar()
    setMensaje(null)
  }

  function borrar(activo) {
    if (!window.confirm(`¿Eliminar "${activo.nombre}" (código ${activo.codigo})?`)) return
    if (!eliminar(activo.id)) {
      setMensaje(ERROR_AL_GUARDAR)
      return
    }
    if (activo.id === idEditado) limpiar()
    setMensaje({ tipo: 'exito', texto: `Activo "${activo.nombre}" eliminado.` })
  }

  return (
    <>
      <h1 className="text-danger fw-bold fst-italic">Inventario de Activos</h1>
      <hr />

      <form ref={formulario} onSubmit={enviar} noValidate>
        <h2 className="h4">{idEditado ? 'Editar activo' : 'Nuevo activo'}</h2>
        <p className="text-secondary small">
          Los campos con <span className="text-danger">*</span> son obligatorios.
        </p>

        <div className="row g-3">
          {CAMPOS.map((campo) => (
            <Campo
              key={campo.nombre}
              campo={campo}
              value={datos[campo.nombre]}
              error={errores[campo.nombre]}
              onChange={cambiarCampo}
            />
          ))}
        </div>

        <div className="d-flex gap-2 mt-4">
          <button type="submit" className="btn btn-danger">
            {idEditado ? 'Guardar cambios' : 'Agregar activo'}
          </button>
          {idEditado && (
            <button type="button" className="btn btn-outline-secondary" onClick={cancelar}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {mensaje && (
        <div
          className={`alert mt-3 mb-0 ${mensaje.tipo === 'error' ? 'alert-danger' : 'alert-success'}`}
          role={mensaje.tipo === 'error' ? 'alert' : 'status'}
        >
          {mensaje.texto}
        </div>
      )}

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-5 mb-3">
        <h2 className="h4 mb-0">Listado de Activos ({activos.length})</h2>
        {activos.length > 0 && (
          <input
            type="search"
            className="form-control buscador"
            aria-label="Buscar activos"
            placeholder="Buscar por código, nombre, estado…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        )}
      </div>

      {visibles.length > 0 ? (
        <TablaActivos activos={visibles} onEditar={editar} onEliminar={borrar} />
      ) : (
        <p className="text-secondary mb-0">
          {activos.length === 0
            ? 'Aún no hay activos. Agrega el primero con el formulario.'
            : `Ningún activo coincide con "${busqueda.trim()}".`}
        </p>
      )}
    </>
  )
}

export default Formulario
