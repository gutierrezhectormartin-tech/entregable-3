// Se calcula una vez al cargar la app, no en cada render
const ANIO = new Date().getFullYear()

function Footer() {
  return (
    <footer>
      <p>© {ANIO} Series Anime · Entregable 3 · Curso Fullstack BIOS</p>
    </footer>
  )
}

export default Footer
