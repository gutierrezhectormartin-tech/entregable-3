import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './sesion'

// Layout route que solo deja pasar con sesión (en inglés suele llamarse ProtectedRoute)
function RutaProtegida() {
  const { sesion } = useAuth()
  const location = useLocation()

  if (!sesion) {
    const desde = location.pathname // a dónde quería ir
    // replace: el login reemplaza a la página protegida en el historial
    return <Navigate to="/login" replace state={{ desde }} />
  }
  return <Outlet /> // con sesión: la ruta hija
}

export default RutaProtegida
