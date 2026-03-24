import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import LibroRoutes from './presentation/routes/LibroRoutes'
import { setupSwagger } from './infrastructure/middlewares/swagger'
import UsuarioRoutes from './presentation/routes/UsuarioRoutes'
import PrestamoRoutes from './presentation/routes/PrestamoRoutes'

dotenv.config()

const app = express()

app.use(cors({
  origin: 'http://localhost:5174',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json())

app.use('/api/libros', LibroRoutes)
app.use('/api/auth', UsuarioRoutes)
app.use('/api/prestamos', PrestamoRoutes)

setupSwagger(app)

app.get('/', (req, res) => {
  res.json({ message: 'API de Libros corriendo correctamente' })
})



export default app