import { Libro } from "../../domain/entities/Libro";
import { ILibroRepository } from "../../domain/interfaces/ILibroRepository";
import logger from "../../infrastructure/logs/logger";
import { LibroActualizarDto } from "../dtos/libros/LibroActualizarDto";
import { LibroCrearDto } from "../dtos/libros/LibroCrearDto";
import { LibroListadoDto } from "../dtos/libros/LibroListadoDto";
import { PaginacionDto } from "../dtos/paginacion/PaginacionDto";
import { PaginacionResponseDto } from "../dtos/paginacion/PaginacionResponseDto";
import { ILibroService } from "../interfaces/ILibroUseCase";

export class LibroService implements ILibroService{

  constructor(private libroRepository: ILibroRepository) {}

  private mapToDto(libro: any): LibroListadoDto {
    return {
      id: libro.id!,
      titulo: libro.titulo,
      autor: libro.autor,
      publicadoEn: libro.publicadoEn,
      estado: libro.estado!,
      creadoEn: libro.creadoEn!,
      actualizadoEn: libro.actualizadoEn!
    }
  }

  async crear(dto: LibroCrearDto): Promise<LibroListadoDto> {
    const libro = await this.libroRepository.crear(dto)
    return this.mapToDto(libro)
  }

  async listar(paginacion: PaginacionDto): Promise<PaginacionResponseDto<LibroListadoDto>> {
    const pagina = paginacion.pagina || 1
    const limite = paginacion.limite || 10

    const { data, total } = await this.libroRepository.listar(
      pagina,
      limite,
      paginacion.filtro,
      paginacion.orden
    )

    return {
      pagina,
      limite,
      total,
      totalPaginas: Math.ceil(total / limite),
      data: data.map(libro => this.mapToDto(libro))
    }
  }

  async obtenerPorId(id: string): Promise<LibroListadoDto | null> {
    const libro = await this.libroRepository.obtenerPorId(id)
    if (!libro) throw new Error(`Libro con id ${id} no encontrado`)
    return this.mapToDto(libro)
  }

  async actualizar(id: string, dto: LibroActualizarDto): Promise<LibroListadoDto | null> {
    const existe = await this.libroRepository.obtenerPorId(id)
    if (!existe) {
      logger.error(`Libro con id ${id} no encontrado`)
      throw new Error(`Libro con id ${id} no encontrado`)
    }
    const libro = await this.libroRepository.actualizar(id, dto)
    logger.info(`Libro actualizado con id: ${id}`)
    return this.mapToDto(libro)
  }

  async eliminar(id: string): Promise<boolean> {
    logger.info(`Eliminando libro con id: ${id}`)
    const existe = await this.libroRepository.obtenerPorId(id)
    if (!existe){
      logger.error(`Libro con id ${id} no encontrado`)
      throw new Error(`Libro con id ${id} no encontrado`)
    } 
    if (existe.estado !== 'disponible') throw new Error('No se puede eliminar un libro prestado o reservado')
    await this.libroRepository.eliminarPrestamos(id)
    const resultado = await this.libroRepository.eliminar(id)
    logger.info(`Libro eliminado con id: ${id}`)
    return resultado
  }
}