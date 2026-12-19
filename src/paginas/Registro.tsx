import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { esquemaRegistro, type DatosRegistro } from '../esquemas/auth.esquema'
import { API_URL } from '../tipos/api'

function Registro() {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(esquemaRegistro) })

  async function crearCuenta(datos: DatosRegistro) {
    const respuesta = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos),
    })
    if (!respuesta.ok) {
      const cuerpo: { error: string } = await respuesta.json()
      setError('root.servidor', { message: cuerpo.error }) // 409 si el email ya existe
      return
    }
    navigate('/login') // 201: la cuenta existe, ahora a iniciar sesión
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
        Crear cuenta
      </button>
    </form>
  )
}

export default Registro
