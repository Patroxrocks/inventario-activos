import { Link } from 'react-router-dom'
import { useActivos } from '../hooks/useActivos'
import { ESTADOS } from '../utils/activos'

function Home() {
  const { activos } = useActivos()
  const resumen = [
    { titulo: 'Total', cantidad: activos.length },
    ...ESTADOS.map((estado) => ({
      titulo: estado,
      cantidad: activos.filter((activo) => activo.estado === estado).length,
    })),
  ]

  return (
    <>
      <h1 className="text-primary fw-bold fst-italic">Bienvenido</h1>
      <hr />
      <p className="lead text-secondary mb-4">
        Registra los activos de TI de tu organización y controla su estado, sus responsables y
        sus requisitos de seguridad.
      </p>

      <h2 className="h4">Resumen del inventario</h2>
      <dl className="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 mb-4">
        {resumen.map(({ titulo, cantidad }) => (
          <div className="col" key={titulo}>
            <div className="border rounded bg-white p-3 h-100">
              <dt className="fw-normal text-secondary">{titulo}</dt>
              <dd className="fs-2 fw-bold mb-0">{cantidad}</dd>
            </div>
          </div>
        ))}
      </dl>

      <Link to="/formulario" className="btn btn-primary">Ir al inventario</Link>
    </>
  )
}

export default Home
