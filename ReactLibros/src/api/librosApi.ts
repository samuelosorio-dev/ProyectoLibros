import type { PaginacionResponse, Libro, LibroCrearDto, LibroActualizarDto } from "../types/interfaces"
import clienteAPI from "./clienteAxios"

export const getLibros = async (
  pagina = 1,
  limite = 5,
  filtro?: string,
  orden?: string
): Promise<PaginacionResponse<Libro>> => {
  const { data } = await clienteAPI.get('/libros', {
    params: { pagina, limite, filtro, orden }
  })
  return data
}

export const getLibroById = async (id: string): Promise<Libro> => {
  const { data } = await clienteAPI.get(`/libros/${id}`)
  return data
}

export const createLibro = async (dto: LibroCrearDto): Promise<Libro> => {
  const { data } = await clienteAPI.post('/libros', dto)
  return data
}

export const updateLibro = async (id: string, dto: LibroActualizarDto): Promise<Libro> => {
  const { data } = await clienteAPI.put(`/libros/${id}`, dto)
  return data
}

export const deleteLibro = async (id: string): Promise<void> => {
  await clienteAPI.delete(`/libros/${id}`)
}