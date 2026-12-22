import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Navigate, useNavigate } from 'react-router'
import { useAuth } from '../auth/sesion'
import { esquemaRegistro, type DatosRegistro } from '../esquemas/auth.esquema'
import { API_URL, ERROR_CONEXION } from '../tipos/api'

function Registro() {
  const navigate = useNavigate()
  const { sesion } = useAuth()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaRegistro) })

  // Con sesión iniciada no hace falta crear otra cuenta
  if (sesion) return <Navigate to="/" replace />

  async function crearCuenta(datos: DatosRegistro) {
    let respuesta: Response
    try {
      respuesta = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos),
      })
    } catch {
      setError('root.servidor', { message: ERROR_CONEXION }) // La API está apagada
      return
    }
    if (!respuesta.ok) {
      // 409: el email ya existe · 429: demasiados intentos · 400: datos inválidos
      const cuerpo = await respuesta.json()
      setError('root.servidor', { message: cuerpo.error ?? 'No se pudo crear la cuenta' })
      for (const [campo, mensajes] of Object.entries(cuerpo.detalles?.fieldErrors ?? {})) {
        setError(campo as keyof DatosRegistro, { message: (mensajes as string[])[0] })
      }
      return
    }
    // 201: la cuenta existe, ahora a iniciar sesión
    navigate('/login', { state: { mensaje: 'Cuenta creada. Ya podés iniciar sesión.' } })
  }

  return (
    <form className="formulario-columna" onSubmit={handleSubmit(crearCuenta)} noValidate>
      <h2>Crear cuenta</h2>
      <label>
        Email
        <input type="email" {...register('email')} />
      </label>
      {errors.email && <p className="error">{errors.email.message}</p>}
      <label>
        Contraseña (mínimo 8 caracteres)
        <input type="password" {...register('password')} />
      </label>
      {errors.password && <p className="error">{errors.password.message}</p>}
      {errors.root?.servidor && <p className="error">{errors.root.servidor.message}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
      </button>
    </form>
  )
}

export default Registro
