import { NavLink } from 'react-router'
import { useAuth } from '../auth/sesion'

function Header() {
  const { sesion, logout } = useAuth() // Sin props: la sesión llega por contexto

  return (
    <header>
      <h1>📺 Series Anime</h1>
      <nav className="menu">
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/favoritos">Favoritos</NavLink>
        {sesion && <NavLink to="/series/nueva">Nueva serie</NavLink>}
        <NavLink to="/acerca">Acerca de</NavLink>
        {sesion ? (
          <>
            <span>{sesion.email}</span>
            <button type="button" onClick={logout}>
              Salir
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Entrar</NavLink>
            <NavLink to="/registro">Crear cuenta</NavLink>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header
