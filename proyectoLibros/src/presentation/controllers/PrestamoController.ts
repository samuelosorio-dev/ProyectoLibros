import { IPrestamoUseCase } from "../../application/interfaces/IPrestamoUseCase"
import { RequestConUsuario } from "../../infrastructure/middlewares/authMiddleware"
import { Request, Response } from 'express'

export class PrestamoController {

  constructor(private prestamoService: IPrestamoUseCase) {}

  async crearPrestamo(req: RequestConUsuario, res: Response): Promise<void> {
    try {
      const usuarioId = req.usuario!.id
      const prestamo = await this.prestamoService.crearPrestamo(req.body, usuarioId)
      res.status(201).json(prestamo)
    } catch (error: any) {
      res.status(400).json({ error: error.message })
    }
  }

  async crearReserva(req: RequestConUsuario, res: Response): Promise<void> {
    try {
      const usuarioId = req.usuario!.id
      const reserva = await this.prestamoService.crearReserva(req.body, usuarioId)
      res.status(201).json(reserva)
    } catch (error: any) {
      res.status(400).json({ error: error.message })
    }
  }

  async devolverLibro(req: RequestConUsuario, res: Response): Promise<void> {
    try {
      const prestamo = await this.prestamoService.devolverLibro(req.params['id'] as string)
      res.status(200).json(prestamo)
    } catch (error: any) {
      res.status(400).json({ error: error.message })
    }
  }

  async cancelarReserva(req: RequestConUsuario, res: Response): Promise<void> {
    try {
      const prestamo = await this.prestamoService.cancelarReserva(req.params['id'] as string)
      res.status(200).json(prestamo)
    } catch (error: any) {
      res.status(400).json({ error: error.message })
    }
  }

  async listarPorUsuario(req: RequestConUsuario, res: Response): Promise<void> {
    try {
      const usuarioId = req.usuario!.id
      const prestamos = await this.prestamoService.listarPorUsuario(usuarioId)
      res.status(200).json(prestamos)
    } catch (error: any) {
      res.status(400).json({ error: error.message })
    }
  }
}