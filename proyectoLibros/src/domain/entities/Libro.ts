export interface Libro {
  id?: string
  titulo: string
  autor: string
  publicadoEn: number
  estado?: 'disponible' | 'reservado' | 'prestado'
  creadoEn?: Date
  actualizadoEn?: Date
}