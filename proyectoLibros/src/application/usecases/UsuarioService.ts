import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { UsuarioRequestDto } from '../dtos/login/UsuarioRequestDto'
import { IUsuarioService } from '../interfaces/IUsuarioService'
import { LoginDto } from '../dtos/login/LoginDto'
import logger from '../../infrastructure/logs/logger'
import { IUsuarioRepository } from '../../domain/interfaces/IUsuarioRepository'


export class UsuarioService implements IUsuarioService {

  constructor(private usuarioRepository: IUsuarioRepository) {}

  async registrar(dto: UsuarioRequestDto): Promise<{ message: string }> {
    const existe = await this.usuarioRepository.buscarPorEmail(dto.email)
    if (existe) throw new Error('El email ya está registrado')

    const passwordHash = await bcrypt.hash(dto.password, 10)
    await this.usuarioRepository.crear(dto.email, passwordHash)

    return { message: 'Usuario registrado correctamente' }
  }

  async login(dto: LoginDto): Promise<{ token: string }> {
    const usuario = await this.usuarioRepository.buscarPorEmail(dto.email)
    if (!usuario){
      logger.error(`Credenciales inválidas para: ${dto.email}`)
      throw new Error('Credenciales inválidas')
    } 

    const passwordValido = await bcrypt.compare(dto.password, usuario.password)
    if (!passwordValido) throw new Error('Credenciales inválidas')

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email },
      process.env.JWT_SECRET as string,
      { expiresIn: '24h' }
    )

    return { token }
  }
}