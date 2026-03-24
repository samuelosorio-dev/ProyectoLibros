import { LoginDto } from "../dtos/login/LoginDto"
import { UsuarioRequestDto } from "../dtos/login/UsuarioRequestDto"

export interface IUsuarioService {
  registrar(dto: UsuarioRequestDto): Promise<{ message: string }>
  login(dto: LoginDto): Promise<{ token: string }>
}