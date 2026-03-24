import { Libro } from '../entities/Libro'

export interface ILibroRepository {
  crear(libro: Libro): Promise<Libro>
  listar(pagina: number, limite: number, filtro?: string, orden?: string): Promise<{ data: Libro[], total: number }>
  obtenerPorId(id: string): Promise<Libro | null>
  actualizar(id: string, libro: Partial<Libro>): Promise<Libro | null>
  eliminar(id: string): Promise<boolean>
  eliminarPrestamos(libroId: string): Promise<void>
}