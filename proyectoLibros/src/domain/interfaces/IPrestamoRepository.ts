import { Prestamo } from "../entities/Prestamo"

export interface IPrestamoRepository {
  crear(prestamo: Prestamo): Promise<Prestamo>
  listarPorUsuario(usuarioId: string): Promise<Prestamo[]>
  listarPorLibro(libroId: string): Promise<Prestamo[]>
  obtenerPorId(id: string): Promise<Prestamo | null>
  actualizar(id: string, prestamo: Partial<Prestamo>): Promise<Prestamo | null>
}