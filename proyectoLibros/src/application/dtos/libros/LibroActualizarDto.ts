export interface LibroActualizarDto {
  titulo?: string
  autor?: string
  publicadoEn?: number
  estado?: 'disponible' | 'reservado' | 'prestado'
}