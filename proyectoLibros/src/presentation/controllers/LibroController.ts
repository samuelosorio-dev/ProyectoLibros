import { PaginacionDto } from "../../application/dtos/paginacion/PaginacionDto"
import { ILibroService } from "../../application/interfaces/ILibroUseCase"
import { Request, Response } from 'express'

/*interface ParamsConId {
  id: string
}*/

export class LibroController {

  constructor(private libroService: ILibroService) {}

    async crear(req: Request, res: Response): Promise<void> {
    try {
      const libro = await this.libroService.crear(req.body)
      res.status(201).json(libro)
    } catch (error: any) {
      res.status(400).json({ error: error.message })
    }
  }

  async listar(req: Request, res: Response): Promise<void> {
  try {
    const paginacion: PaginacionDto = {
      pagina: Number(req.query.pagina) || 1,
      limite: Number(req.query.limite) || 10,
      filtro: typeof req.query.filtro === 'string' ? req.query.filtro : undefined,
      orden: typeof req.query.orden === 'string' ? req.query.orden : undefined
    }

    const resultado = await this.libroService.listar(paginacion)
    res.status(200).json(resultado)
  } catch (error: any) {
    res.status(400).json({ error: error.message })
  }
}
/*
  async obtenerPorId(req: Request<ParamsConId>, res: Response): Promise<void> {
    try {
      const libro = await this.libroService.obtenerPorId(req.params.id)
      res.status(200).json(libro)
    } catch (error: any) {
      res.status(404).json({ error: error.message })
    }
  }


  async actualizar(req: Request<ParamsConId>, res: Response): Promise<void> {
    try {
      const libro = await this.libroService.actualizar(req.params.id, req.body)
      res.status(200).json(libro)
    } catch (error: any) {
      res.status(400).json({ error: error.message })
    }
  }

  async eliminar(req: Request<ParamsConId>, res: Response): Promise<void> {
    try {
      await this.libroService.eliminar(req.params.id)
      res.status(200).json({ message: 'Libro eliminado correctamente' })
    } catch (error: any) {
      res.status(400).json({ error: error.message })
    }
  }*/

  async obtenerPorId(req: Request, res: Response): Promise<void> {
  try {
    const id = req.params['id'] as string
    const libro = await this.libroService.obtenerPorId(id)
    res.status(200).json(libro)
  } catch (error: any) {
    res.status(404).json({ error: error.message })
  }
}

async actualizar(req: Request, res: Response): Promise<void> {
  try {
    const id = req.params['id'] as string
    const libro = await this.libroService.actualizar(id, req.body)
    res.status(200).json(libro)
  } catch (error: any) {
    res.status(400).json({ error: error.message })
  }
}

async eliminar(req: Request, res: Response): Promise<void> {
  try {
    const id = req.params['id'] as string
    await this.libroService.eliminar(id)
    res.status(200).json({ message: 'Libro eliminado correctamente' })
  } catch (error: any) {
    res.status(400).json({ error: error.message })
  }
}
}