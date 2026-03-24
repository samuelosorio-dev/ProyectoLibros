import { Libro } from "../../domain/entities/Libro"
import { ILibroRepository } from "../../domain/interfaces/ILibroRepository"
import prisma from "../database/prismaClient"


export class LibroRepository implements ILibroRepository {

  async crear(libro: Libro): Promise<Libro> {
    return await prisma.libro.create({ data: libro as any })
  }

  async listar(pagina: number, limite: number, filtro?: string, orden?: string): Promise<{ data: Libro[], total: number }> {
  const paginaActual = pagina || 1
  const limiteActual = limite || 10
  const skip = (paginaActual - 1) * limiteActual

  const where = filtro ? {
    OR: [
      { titulo: { contains: filtro, mode: 'insensitive' as const } },
      { autor: { contains: filtro, mode: 'insensitive' as const } }
    ]
  } : undefined

  const [data, total] = await Promise.all([
    prisma.libro.findMany({
      skip,
      take: limiteActual,
      where,
      orderBy: orden ? { [orden]: 'asc' } : { creadoEn: 'desc' }
    }),
    prisma.libro.count({ where })
  ])

  return { data: data as Libro[], total }
}

  async obtenerPorId(id: string): Promise<Libro | null> {
    return await prisma.libro.findUnique({ where: { id } })
  }

  async actualizar(id: string, libro: Partial<Libro>): Promise<Libro | null> {
    return await prisma.libro.update({
      where: { id },
      data: libro as any
    })
  }

  async eliminar(id: string): Promise<boolean> {
    await prisma.libro.delete({ where: { id } })
    return true
  }

  async eliminarPrestamos(libroId: string): Promise<void> {
  await prisma.prestamo.deleteMany({
    where: { libroId }
  })
}
}