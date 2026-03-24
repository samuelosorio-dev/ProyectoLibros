import { PrestamoCrearDto } from "../dtos/prestamos/PrestamoCrearDto"
import { PrestamoListadoDto } from "../dtos/prestamos/PrestamoListadoDto"

export interface IPrestamoUseCase {
  crearPrestamo(dto: PrestamoCrearDto, usuarioId: string): Promise<PrestamoListadoDto>
  crearReserva(dto: PrestamoCrearDto, usuarioId: string): Promise<PrestamoListadoDto>
  devolverLibro(prestamoId: string): Promise<PrestamoListadoDto>
  cancelarReserva(prestamoId: string): Promise<PrestamoListadoDto>
  listarPorUsuario(usuarioId: string): Promise<PrestamoListadoDto[]>
}