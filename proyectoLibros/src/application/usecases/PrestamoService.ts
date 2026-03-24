import { ILibroRepository } from "../../domain/interfaces/ILibroRepository"
import { IPrestamoRepository } from "../../domain/interfaces/IPrestamoRepository"
import logger from "../../infrastructure/logs/logger"
import { PrestamoCrearDto } from "../dtos/prestamos/PrestamoCrearDto"
import { PrestamoListadoDto } from "../dtos/prestamos/PrestamoListadoDto"
import { IPrestamoUseCase } from "../interfaces/IPrestamoUseCase"

export class PrestamoService implements IPrestamoUseCase {

  constructor(
    private prestamoRepository: IPrestamoRepository,
    private libroRepository: ILibroRepository
  ) {}

  private mapToDto(prestamo: any): PrestamoListadoDto {
    return {
      id: prestamo.id,
      libroId: prestamo.libroId,
      usuarioId: prestamo.usuarioId,
      tipo: prestamo.tipo,
      estado: prestamo.estado,
      fechaInicio: prestamo.fechaInicio,
      fechaFin: prestamo.fechaFin
    }
  }

  async crearPrestamo(dto: PrestamoCrearDto, usuarioId: string): Promise<PrestamoListadoDto> {
    logger.info(`Creando préstamo para libro: ${dto.libroId}`)
    const libro = await this.libroRepository.obtenerPorId(dto.libroId)
    if (!libro) throw new Error('Libro no encontrado')
    if (libro.estado !== 'disponible') throw new Error('El libro no está disponible')

    const prestamo = await this.prestamoRepository.crear({
      libroId: dto.libroId,
      usuarioId,
      tipo: 'prestamo',
      estado: 'activo'
    })

    await this.libroRepository.actualizar(dto.libroId, { estado: 'prestado' })
    logger.info(`Préstamo creado con id: ${prestamo.id}`)
    return this.mapToDto(prestamo)
  }

  async crearReserva(dto: PrestamoCrearDto, usuarioId: string): Promise<PrestamoListadoDto> {
    logger.info(`Creando reserva para libro: ${dto.libroId}`)
    const libro = await this.libroRepository.obtenerPorId(dto.libroId)
    if (!libro) throw new Error('Libro no encontrado')
    if (libro.estado !== 'disponible') throw new Error('El libro no está disponible para reservar')

    const prestamo = await this.prestamoRepository.crear({
      libroId: dto.libroId,
      usuarioId,
      tipo: 'reserva',
      estado: 'activo'
    })

    await this.libroRepository.actualizar(dto.libroId, { estado: 'reservado' })
    logger.info(`Reserva creada con id: ${prestamo.id}`)
    return this.mapToDto(prestamo)
  }

  async devolverLibro(prestamoId: string): Promise<PrestamoListadoDto> {
    logger.info(`Devolviendo libro del préstamo: ${prestamoId}`)
    const prestamo = await this.prestamoRepository.obtenerPorId(prestamoId)
    if (!prestamo) throw new Error('Préstamo no encontrado')
    if (prestamo.tipo !== 'prestamo') throw new Error('Este registro no es un préstamo')
    if (prestamo.estado !== 'activo') throw new Error('El préstamo no está activo')

    const actualizado = await this.prestamoRepository.actualizar(prestamoId, {
      estado: 'devuelto',
      fechaFin: new Date()
    })

    await this.libroRepository.actualizar(prestamo.libroId, { estado: 'disponible' })
    logger.info(`Libro devuelto del préstamo: ${prestamoId}`)
    return this.mapToDto(actualizado)
  }

  async cancelarReserva(prestamoId: string): Promise<PrestamoListadoDto> {
    logger.info(`Cancelando reserva: ${prestamoId}`)
    const prestamo = await this.prestamoRepository.obtenerPorId(prestamoId)
    if (!prestamo) throw new Error('Reserva no encontrada')
    if (prestamo.tipo !== 'reserva') throw new Error('Este registro no es una reserva')
    if (prestamo.estado !== 'activo') throw new Error('La reserva no está activa')

    const actualizado = await this.prestamoRepository.actualizar(prestamoId, {
      estado: 'cancelado',
      fechaFin: new Date()
    })

    await this.libroRepository.actualizar(prestamo.libroId, { estado: 'disponible' })
    logger.info(`Reserva cancelada: ${prestamoId}`)
    return this.mapToDto(actualizado)
  }

  async listarPorUsuario(usuarioId: string): Promise<PrestamoListadoDto[]> {
    const prestamos = await this.prestamoRepository.listarPorUsuario(usuarioId)
    return prestamos.map(p => this.mapToDto(p))
  }
}