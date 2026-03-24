export interface Libro {
  id: string
  titulo: string
  autor: string
  publicadoEn: number
  estado: 'disponible' | 'reservado' | 'prestado'
  creadoEn: string
  actualizadoEn: string
}

export interface LibroCrearDto {
  titulo: string
  autor: string
  publicadoEn: number
}

export interface LibroActualizarDto {
  titulo?: string
  autor?: string
  publicadoEn?: number
}

export interface PaginacionResponse<T> {
  pagina: number
  limite: number
  total: number
  totalPaginas: number
  data: T[]
}

export interface Prestamo {
  id: string
  libroId: string
  usuarioId: string
  tipo: 'prestamo' | 'reserva'
  estado: 'activo' | 'devuelto' | 'cancelado'
  fechaInicio: string
  fechaFin?: string | null
}

export interface LoginDto {
  email: string
  password: string
}

export interface RegisterDto {
  email: string
  password: string
}

export interface AuthResponse {
  token: string
}