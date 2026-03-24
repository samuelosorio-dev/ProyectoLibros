export interface LibroCrearDto {
  titulo: string
  autor: string
  publicadoEn: number
  estado?: 'disponible' | 'reservado' | 'prestado'
}