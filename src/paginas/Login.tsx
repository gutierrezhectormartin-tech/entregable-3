import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth/sesion'
import { esquemaLogin, type DatosLogin } from '../esquemas/auth.esquema'
import { API_URL, ERROR_CONEXION } from '../tipos/api'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaLogin) })

  async function entrar(datos: DatosLogin) {
    let respuesta: Response
    try {
      respuesta = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      })
    } catch {
      setError('root.servidor', { message: ERROR_CONEXION }) // La API está apagada
      return
    }
    const cuerpo = await respuesta.json()
    if (!respuesta.ok) {
      // 401: email o contraseña incorrectos · 429: demasiados intentos · 400: datos inválidos
      setError('root.servidor', { message: cuerpo.error ?? 'No se pudo iniciar sesión' })
      for (const [campo, mensajes] of Object.entries(cuerpo.detalles?.fieldErrors ?? {})) {
        setError(campo as keyof DatosLogin, { message: (mensajes as string[])[0] })
      }
      return
    }
    login({ token: cuerpo.token, email: datos.email }) // dispatch LOGIN y localStorage
    const desde = location.state?.desde ?? '/' // La página que pidió antes del login
    navigate(desde, { replace: true })
  }

  return (
    <form className="formulario-columna" onSubmit={handleSubmit(entrar)} noValidate>
      <h2>Iniciar sesión</h2>
      {location.state?.mensaje && <p className="mensaje-ok">{location.state.mensaje}</p>}
      <label>
        Email
        <input type="email" {...register('email')} />
      </label>
      {errors.email && <p className="error">{errors.email.message}</p>}
      <label>
        Contraseña
        <input type="password" {...register('password')} />
      </label>
      {errors.password && <p className="error">{errors.password.message}</p>}
      {errors.root?.servidor && <p className="error">{errors.root.servidor.message}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Entrando...' : 'Entrar'}
      </button>
      <p>
        ¿No tenés cuenta? <Link to="/registro">Creá una</Link>
      </p>
    </form>
  )
}

export default Login
