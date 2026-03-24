import { Prestamo } from "../../domain/entities/Prestamo"
import { IPrestamoRepository } from "../../domain/interfaces/IPrestamoRepository"
import prisma from "../database/prismaClient"

export class PrestamoRepository implements IPrestamoRepository {

  async crear(prestamo: Prestamo): Promise<Prestamo> {
    return await prisma.prestamo.create({
      data: prestamo as any
    }) as Prestamo
  }

  async listarPorUsuario(usuarioId: string): Promise<Prestamo[]> {
    return await prisma.prestamo.findMany({
      where: { usuarioId }
    }) as Prestamo[]
  }

  async listarPorLibro(libroId: string): Promise<Prestamo[]> {
    return await prisma.prestamo.findMany({
      where: { libroId }
    }) as Prestamo[]
  }

  async obtenerPorId(id: string): Promise<Prestamo | null> {
    return await prisma.prestamo.findUnique({
      where: { id }
    }) as Prestamo | null
  }

  async actualizar(id: string, prestamo: Partial<Prestamo>): Promise<Prestamo | null> {
    return await prisma.prestamo.update({
      where: { id },
      data: prestamo as any
    }) as Prestamo
  }
}