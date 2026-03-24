
import { Request, Response } from 'express'
import { IUsuarioService } from '../../application/interfaces/IUsuarioService'

export class UsuarioController {

  constructor(private usuarioService: IUsuarioService) {}

  async registrar(req: Request, res: Response): Promise<void> {
    try {
      const resultado = await this.usuarioService.registrar(req.body)
      res.status(201).json(resultado)
    } catch (error: any) {
      res.status(400).json({ error: error.message })
    }
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const resultado = await this.usuarioService.login(req.body)
      res.status(200).json(resultado)
    } catch (error: any) {
      res.status(401).json({ error: error.message })
    }
  }
}