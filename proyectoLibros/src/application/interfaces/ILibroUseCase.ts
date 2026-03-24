import { Libro } from "../../domain/entities/Libro"
import { LibroActualizarDto } from "../dtos/libros/LibroActualizarDto"
import { LibroCrearDto } from "../dtos/libros/LibroCrearDto"
import { LibroListadoDto } from "../dtos/libros/LibroListadoDto"
import { PaginacionDto } from "../dtos/paginacion/PaginacionDto"
import { PaginacionResponseDto } from "../dtos/paginacion/PaginacionResponseDto"

export interface ILibroService {
  crear(dto: LibroCrearDto): Promise<LibroListadoDto>
  listar(paginacion: PaginacionDto): Promise<PaginacionResponseDto<LibroListadoDto>>
  obtenerPorId(id: string): Promise<LibroListadoDto | null>
  actualizar(id: string, dto: LibroActualizarDto): Promise<LibroListadoDto | null>
  eliminar(id: string): Promise<boolean>
}