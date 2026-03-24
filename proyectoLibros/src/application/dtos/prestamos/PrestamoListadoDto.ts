export interface PrestamoListadoDto {
  id: string
  libroId: string
  usuarioId: string
  tipo: string
  estado: string
  fechaInicio: Date
  fechaFin?: Date | null
}