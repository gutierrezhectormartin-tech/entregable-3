import { useReducer, type ReactNode } from 'react'
import { AuthContext, sesionReducer, type Sesion } from './sesion'

const CLAVE = 'series-anime-sesion'

// Al cargar la página, recupera la sesión guardada (si hay)
function leerSesionGuardada(): Sesion | null {
  const guardada = localStorage.getItem(CLAVE)
  return guardada ? JSON.parse(guardada) : null
}

function AuthProvider({ children }: { children: ReactNode }) {
  const [sesion, dispatch] = useReducer(sesionReducer, null, leerSesionGuardada)

  function login(nueva: Sesion) {
    localStorage.setItem(CLAVE, JSON.stringify(nueva))
    dispatch({ type: 'LOGIN', sesion: nueva })
  }

  function logout() {
    localStorage.removeItem(CLAVE)
    dispatch({ type: 'LOGOUT' })
  }

  const valor = { sesion, login, logout }
  return <AuthContext value={valor}>{children}</AuthContext>
}

export default AuthProvider
