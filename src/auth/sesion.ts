import { createContext, useContext } from 'react'

// Lo que guardamos de la sesión: el JWT y quién inició sesión
export type Sesion = { token: string; email: string }

// Las dos cosas que le pueden pasar a la sesión
export type AccionSesion = { type: 'LOGIN'; sesion: Sesion } | { type: 'LOGOUT' }

// Reducer: recibe el estado actual y una acción, y devuelve el estado nuevo
export function sesionReducer(_actual: Sesion | null, accion: AccionSesion): Sesion | null {
  switch (accion.type) {
    case 'LOGIN':
      return accion.sesion
    case 'LOGOUT':
      return null
  }
}

type ValorAuth = {
  sesion: Sesion | null
  login: (sesion: Sesion) => void
  logout: () => void
}

export const AuthContext = createContext<ValorAuth | null>(null)

// Cualquier componente dentro de <AuthProvider> lee la sesión con useAuth()
export function useAuth() {
  const valor = useContext(AuthContext)
  if (valor === null) {
    throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  }
  return valor
}
