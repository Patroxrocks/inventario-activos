import iconoImagen from './img/1.svg'
import guacamayo from './img/2.webp'

const IMAGENES = [
  { src: iconoImagen, titulo: 'Ícono de imagen', alt: 'Ícono blanco de una fotografía sobre un círculo azul' },
  { src: guacamayo, titulo: 'Guacamayo', alt: 'Ilustración de un guacamayo hecha con polígonos de colores' },
]

function Imagenes() {
  return (
    <>
      <h1 className="text-success fw-bold fst-italic">Imágenes</h1>
      <hr />
      <div className="row g-4">
        {IMAGENES.map(({ src, titulo, alt }) => (
          <div className="col-12 col-sm-6 col-lg-4" key={titulo}>
            <figure className="card h-100 shadow-sm mb-0">
              <img src={src} alt={alt} className="card-img-top imagen-galeria" />
              <figcaption className="card-body">{titulo}</figcaption>
            </figure>
          </div>
        ))}
      </div>
    </>
  )
}

export default Imagenes
