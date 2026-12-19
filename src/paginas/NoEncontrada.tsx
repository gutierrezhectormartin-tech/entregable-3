import { Link, useLocation } from 'react-router'

function NoEncontrada() {
  const location = useLocation()

  return (
    <section className="seccion">
      <h2>404: página no encontrada</h2>
      <p>No existe la ruta {location.pathname}</p>
      <Link to="/">Volver al Inicio</Link>
    </section>
  )
}

export default NoEncontrada
