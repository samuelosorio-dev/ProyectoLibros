import { Usuarios } from "../entities/Usuarios"

export interface IUsuarioRepository {
  crear(email: string, password: string): Promise<Usuarios>
  buscarPorEmail(email: string): Promise<Usuarios | null>
}