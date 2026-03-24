import { Usuarios } from "../../domain/entities/Usuarios"
import { IUsuarioRepository } from "../../domain/interfaces/IUsuarioRepository"
import prisma from "../database/prismaClient"


export class UsuarioRepository implements IUsuarioRepository {

  async crear(email: string, password: string): Promise<Usuarios> {
    return await prisma.usuarios.create({
      data: { email, password }
    }) as Usuarios
  }

  async buscarPorEmail(email: string): Promise<Usuarios | null> {
    return await prisma.usuarios.findUnique({
      where: { email }
    }) as Usuarios | null
  }
}