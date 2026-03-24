export interface Prestamo {
  id?: string
  libroId: string
  usuarioId: string
  tipo: 'prestamo' | 'reserva'
  estado?: 'activo' | 'devuelto' | 'cancelado'
  fechaInicio?: Date
  fechaFin?: Date
}