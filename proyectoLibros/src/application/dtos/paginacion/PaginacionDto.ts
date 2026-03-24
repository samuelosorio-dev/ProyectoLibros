export interface PaginacionDto {
  pagina: number
  limite: number
  filtro?: string
  orden?: string
}