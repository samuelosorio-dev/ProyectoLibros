import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface RequestConUsuario extends Request {
  usuario?: {
    id: string
    email: string
  }
}

export const authMiddleware = (
  req: RequestConUsuario,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Token no proporcionado' })
      return
    }

    const token = authHeader.split(' ')[1]

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as { id: string, email: string }

    req.usuario = decoded
    next()

  } catch (error) {
    res.status(401).json({ error: 'Token inválido o expirado' })
  }
}