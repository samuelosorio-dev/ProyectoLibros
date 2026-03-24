import { Router } from "express"
import { UsuarioService } from "../../application/usecases/UsuarioService"
import { UsuarioRepository } from "../../infrastructure/repositories/UsuarioRepository"
import { UsuarioController } from "../controllers/UsuarioController"

const router = Router()

const usuarioRepository = new UsuarioRepository()
const usuarioService = new UsuarioService(usuarioRepository)
const usuarioController = new UsuarioController(usuarioService)

/**
 * @swagger
 * /api/auth/registro:
 *   post:
 *     summary: Registrar usuario
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: "usuario@email.com"
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       201:
 *         description: Usuario registrado
 *       400:
 *         description: Error al registrar
 */
router.post('/registro', (req, res) => usuarioController.registrar(req, res))

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Login de usuario
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: "usuario@email.com"
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Token generado
 *       401:
 *         description: Credenciales inválidas
 */
router.post('/login', (req, res) => usuarioController.login(req, res))

export default router