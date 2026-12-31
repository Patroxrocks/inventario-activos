import { CAMPOS } from '../utils/activos'

const COLORES = {
  Alta: 'text-bg-danger',
  Media: 'text-bg-warning',
  Baja: 'text-bg-success',
  Activo: 'text-bg-success',
  Obsoleto: 'text-bg-secondary',
  'Bajo Revisión': 'text-bg-info',
  Mantenimiento: 'text-bg-warning',
}

const CON_ETIQUETA = ['confidencialidad', 'integridad', 'disponibilidad', 'estado']

function Valor({ nombre, valor }) {
  if (!valor) return <span className="text-secondary">—</span>
  if (CON_ETIQUETA.includes(nombre)) {
    return <span className={`badge ${COLORES[valor] ?? 'text-bg-light'}`}>{valor}</span>
  }
  if (nombre === 'fechaParchado') return valor.split('-').reverse().join('-')
  return valor
}

function TablaActivos({ activos, onEditar, onEliminar }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle small tabla-activos">
        <thead className="table-danger">
          <tr>
            <th scope="col">#</th>
            {CAMPOS.map(({ nombre, etiqueta, columna }) => (
              <th scope="col" key={nombre}>{columna ?? etiqueta}</th>
            ))}
            <th scope="col">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {activos.map((activo, i) => (
            <tr key={activo.id}>
              <th scope="row">{i + 1}</th>
              {CAMPOS.map(({ nombre }) => (
                <td key={nombre} className={`col-${nombre}`}>
                  <Valor nombre={nombre} valor={activo[nombre]} />
                </td>
              ))}
              <td>
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    aria-label={`Editar ${activo.nombre}`}
                    onClick={() => onEditar(activo)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    aria-label={`Eliminar ${activo.nombre}`}
                    onClick={() => onEliminar(activo)}
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TablaActivos
