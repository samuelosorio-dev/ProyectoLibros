export interface PaginacionResponseDto<T> {
  pagina: number
  limite: number
  total: number
  totalPaginas: number
  data: T[]
}