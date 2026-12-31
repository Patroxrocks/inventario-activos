import { Link } from 'react-router-dom'

function NoEncontrada() {
  return (
    <>
      <h1 className="fw-bold fst-italic">Página no encontrada</h1>
      <hr />
      <p>La dirección que abriste no existe en esta aplicación.</p>
      <Link to="/" className="btn btn-primary">Volver al inicio</Link>
    </>
  )
}

export default NoEncontrada
