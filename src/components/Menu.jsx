import { NavLink } from 'react-router-dom'

function Menu() {
  return (
    <nav
      className="navbar navbar-dark bg-dark rounded shadow-sm px-3 py-3"
      aria-label="Navegación principal"
    >
      <div className="d-flex gap-3 justify-content-center flex-wrap w-100">
        <NavLink to="/" end className="btn btn-primary">Inicio</NavLink>
        <NavLink to="/formulario" className="btn btn-danger">Inventario</NavLink>
        <NavLink to="/imagenes" className="btn btn-success">Imágenes</NavLink>
      </div>
    </nav>
  )
}

export default Menu
