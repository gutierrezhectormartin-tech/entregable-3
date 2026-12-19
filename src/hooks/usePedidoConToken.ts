import { useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth/sesion'
import { API_URL } from '../tipos/api'

type Metodo = 'POST' | 'PUT' | 'DELETE'

// Para las rutas de la API que piden JWT (crear, editar y borrar).
// Si la API responde 401 (el token venció: dura 1 hora), cierra la sesión y manda al login.
export function usePedidoConToken() {
  const { sesion, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  return async function pedir(ruta: string, metodo: Metodo, cuerpo?: unknown) {
    const respuesta = await fetch(`${API_URL}${ruta}`, {
      method: metodo,
      headers: {
        ...(cuerpo !== undefined && { 'Content-Type': 'application/json' }),
        Authorization: `Bearer ${sesion?.token}`,
      },
      body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
    })

    if (respuesta.status === 401) {
      logout()
      navigate('/login', {
        replace: true,
        state: { desde: location.pathname, aviso: 'Tu sesión venció. Volvé a iniciar sesión.' },
      })
    }
    return respuesta
  }
}
